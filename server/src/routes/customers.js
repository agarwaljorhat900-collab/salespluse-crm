import express from 'express';
import { body } from 'express-validator';
import { authorize, protect } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';
import Customer from '../models/Customer.js';
import { buildQueryOptions } from '../utils/apiFeatures.js';

const router = express.Router();
router.use(protect);

// GET /api/customers
router.get('/', async (req, res, next) => {
  try {
    const { filter, page, limit, skip, sort } = buildQueryOptions(
      req.query,
      ['name', 'company', 'industry'],
      ['status', 'industry', 'accountOwner']
    );

    const [customers, total] = await Promise.all([
      Customer.find(filter).sort(sort).skip(skip).limit(limit),
      Customer.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: customers,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/customers
router.post(
  '/',
  [
    body('name').trim().notEmpty().withMessage('Contact name is required'),
    body('company').trim().notEmpty().withMessage('Company is required'),
  ],
  validateRequest,
  async (req, res, next) => {
    try {
      const customer = await Customer.create({ ...req.body, createdBy: req.user._id });
      res.status(201).json({ success: true, data: customer });
    } catch (err) {
      next(err);
    }
  }
);

// GET /api/customers/:id
router.get('/:id', async (req, res, next) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) return res.status(404).json({ success: false, message: 'Customer not found' });
    res.json({ success: true, data: customer });
  } catch (err) {
    next(err);
  }
});

// PUT /api/customers/:id
router.put('/:id', async (req, res, next) => {
  try {
    const customer = await Customer.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!customer) return res.status(404).json({ success: false, message: 'Customer not found' });
    res.json({ success: true, data: customer });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/customers/:id
router.delete('/:id', authorize('Admin', 'Sales Manager'), async (req, res, next) => {
  try {
    const customer = await Customer.findByIdAndDelete(req.params.id);
    if (!customer) return res.status(404).json({ success: false, message: 'Customer not found' });
    res.json({ success: true, message: 'Customer deleted' });
  } catch (err) {
    next(err);
  }
});

export default router;
