import express from 'express';
import { body } from 'express-validator';
import { authorize, protect } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';
import Deal from '../models/Deal.js';
import { buildQueryOptions } from '../utils/apiFeatures.js';

const router = express.Router();
router.use(protect);

// GET /api/deals
router.get('/', async (req, res, next) => {
  try {
    const { filter, page, limit, skip, sort } = buildQueryOptions(
      req.query,
      ['title', 'customer', 'company'],
      ['stage', 'owner']
    );

    const [deals, total] = await Promise.all([
      Deal.find(filter).sort(sort).skip(skip).limit(limit),
      Deal.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: deals,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/deals
router.post(
  '/',
  [
    body('title').trim().notEmpty().withMessage('Deal title is required'),
    body('customer').trim().notEmpty().withMessage('Customer is required'),
    body('company').trim().notEmpty().withMessage('Company is required'),
    body('value').isNumeric().withMessage('Deal value must be a number'),
  ],
  validateRequest,
  async (req, res, next) => {
    try {
      const deal = await Deal.create({ ...req.body, createdBy: req.user._id });
      res.status(201).json({ success: true, data: deal });
    } catch (err) {
      next(err);
    }
  }
);

// PATCH /api/deals/:id/stage
router.patch('/:id/stage', async (req, res, next) => {
  try {
    const deal = await Deal.findByIdAndUpdate(
      req.params.id,
      { stage: req.body.stage, ...(req.body.probability !== undefined ? { probability: req.body.probability } : {}) },
      { new: true, runValidators: true }
    );
    if (!deal) return res.status(404).json({ success: false, message: 'Deal not found' });
    res.json({ success: true, data: deal });
  } catch (err) {
    next(err);
  }
});

// PUT /api/deals/:id
router.put('/:id', async (req, res, next) => {
  try {
    const deal = await Deal.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!deal) return res.status(404).json({ success: false, message: 'Deal not found' });
    res.json({ success: true, data: deal });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/deals/:id
router.delete('/:id', authorize('Admin', 'Sales Manager'), async (req, res, next) => {
  try {
    const deal = await Deal.findByIdAndDelete(req.params.id);
    if (!deal) return res.status(404).json({ success: false, message: 'Deal not found' });
    res.json({ success: true, message: 'Deal deleted' });
  } catch (err) {
    next(err);
  }
});

export default router;
