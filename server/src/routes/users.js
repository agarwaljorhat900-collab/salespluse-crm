import express from 'express';
import { body } from 'express-validator';
import { authorize, protect } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';
import User from '../models/User.js';
import { buildQueryOptions } from '../utils/apiFeatures.js';

const router = express.Router();

router.use(protect);
router.use(authorize('Admin', 'Sales Manager'));

// GET /api/users
router.get('/', async (req, res, next) => {
  try {
    const { filter, page, limit, skip, sort } = buildQueryOptions(
      req.query,
      ['name', 'email', 'department'],
      ['role', 'status', 'department']
    );

    const [users, total] = await Promise.all([
      User.find(filter).select('-passwordHash').sort(sort).skip(skip).limit(limit),
      User.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: users,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/users (Admin only)
router.post(
  '/',
  authorize('Admin'),
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
    body('password').isLength({ min: 8 }).withMessage('Password must be 8+ characters'),
    body('role').isIn(['Admin', 'Sales Manager', 'Sales Executive']),
  ],
  validateRequest,
  async (req, res, next) => {
    try {
      const { name, email, password, role, department = 'Sales' } = req.body;
      const passwordHash = await User.hashPassword(password);
      const user = await User.create({
        name,
        email,
        company: req.user.company,
        passwordHash,
        role,
        department,
      });

      const safe = user.toObject();
      delete safe.passwordHash;
      res.status(201).json({ success: true, data: safe });
    } catch (err) {
      next(err);
    }
  }
);

// PATCH /api/users/:id/role (Admin only)
router.patch('/:id/role', authorize('Admin'), async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role: req.body.role },
      { new: true, runValidators: true }
    ).select('-passwordHash');
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/users/:id/status (Admin only)
router.patch('/:id/status', authorize('Admin'), async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    ).select('-passwordHash');
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
});

export default router;
