import crypto from 'crypto';
import express from 'express';
import { body } from 'express-validator';
import jwt from 'jsonwebtoken';
import { protect } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';
import User from '../models/User.js';

const router = express.Router();

const signToken = (user, rememberMe = true) => {
  return jwt.sign(
    {
      sub: user._id.toString(),
      email: user.email,
      name: user.name,
      company: user.company,
      role: user.role,
    },
    process.env.JWT_SECRET,
    { expiresIn: rememberMe ? process.env.JWT_EXPIRES_IN || '7d' : '8h' }
  );
};

// POST /api/auth/register
router.post(
  '/register',
  [
    body('name').trim().isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
    body('company').trim().notEmpty().withMessage('Company is required'),
    body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
    body('password')
      .isLength({ min: 8 })
      .matches(/^(?=.*[A-Za-z])(?=.*\d).+$/)
      .withMessage('Password must be 8+ chars and include a letter and number'),
    body('role')
      .optional()
      .isIn(['Admin', 'Sales Manager', 'Sales Executive'])
      .withMessage('Invalid role'),
  ],
  validateRequest,
  async (req, res, next) => {
    try {
      const { name, company, email, password, role = 'Admin', rememberMe = true } = req.body;
      const existing = await User.findOne({ email });
      if (existing) {
        return res.status(409).json({ success: false, message: 'Email already registered' });
      }

      const passwordHash = await User.hashPassword(password);
      const user = await User.create({ name, company, email, passwordHash, role });
      const token = signToken(user, rememberMe);

      res.status(201).json({
        success: true,
        token,
        user: {
          id: user._id,
          name: user.name,
          company: user.company,
          email: user.email,
          role: user.role,
          createdAt: user.createdAt,
        },
      });
    } catch (err) {
      next(err);
    }
  }
);

// POST /api/auth/login
router.post(
  '/login',
  [
    body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required'),
  ],
  validateRequest,
  async (req, res, next) => {
    try {
      const { email, password, rememberMe = true } = req.body;
      const user = await User.findOne({ email });
      if (!user || !(await user.comparePassword(password))) {
        return res.status(401).json({ success: false, message: 'Invalid email or password' });
      }
      if (user.status === 'Suspended') {
        return res.status(403).json({ success: false, message: 'Account suspended by admin' });
      }

      const token = signToken(user, rememberMe);
      res.json({
        success: true,
        token,
        user: {
          id: user._id,
          name: user.name,
          company: user.company,
          email: user.email,
          role: user.role,
          createdAt: user.createdAt,
        },
      });
    } catch (err) {
      next(err);
    }
  }
);

// POST /api/auth/forgot-password
router.post(
  '/forgot-password',
  [body('email').isEmail().normalizeEmail().withMessage('Valid email is required')],
  validateRequest,
  async (req, res, next) => {
    try {
      const user = await User.findOne({ email: req.body.email });
      if (!user) {
        return res.status(404).json({ success: false, message: 'No account found with that email' });
      }

      const resetToken = crypto.randomBytes(20).toString('hex');
      user.resetToken = resetToken;
      user.resetTokenExpiresAt = new Date(Date.now() + 15 * 60 * 1000);
      await user.save();

      res.json({
        success: true,
        message: 'Password reset token generated',
        resetToken,
      });
    } catch (err) {
      next(err);
    }
  }
);

// POST /api/auth/reset-password
router.post(
  '/reset-password',
  [
    body('token').notEmpty().withMessage('Reset token is required'),
    body('password')
      .isLength({ min: 8 })
      .matches(/^(?=.*[A-Za-z])(?=.*\d).+$/)
      .withMessage('Password must be 8+ chars and include a letter and number'),
  ],
  validateRequest,
  async (req, res, next) => {
    try {
      const { token, password } = req.body;
      const user = await User.findOne({
        resetToken: token,
        resetTokenExpiresAt: { $gt: new Date() },
      });

      if (!user) {
        return res.status(400).json({ success: false, message: 'Invalid or expired reset token' });
      }

      user.passwordHash = await User.hashPassword(password);
      user.resetToken = null;
      user.resetTokenExpiresAt = null;
      await user.save();

      res.json({ success: true, message: 'Password updated successfully' });
    } catch (err) {
      next(err);
    }
  }
);

// GET /api/auth/me
router.get('/me', protect, (req, res) => {
  res.json({ success: true, user: req.user });
});

export default router;
