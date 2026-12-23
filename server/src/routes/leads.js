import express from 'express';
import { body } from 'express-validator';
import { authorize, protect } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';
import Lead from '../models/Lead.js';
import { buildQueryOptions } from '../utils/apiFeatures.js';

const router = express.Router();
router.use(protect);

// GET /api/leads (Pagination, Filtering, Search)
router.get('/', async (req, res, next) => {
  try {
    const { filter, page, limit, skip, sort } = buildQueryOptions(
      req.query,
      ['name', 'company', 'email', 'phone'],
      ['stage', 'priority', 'source', 'owner']
    );

    const [leads, total] = await Promise.all([
      Lead.find(filter).sort(sort).skip(skip).limit(limit),
      Lead.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: leads,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/leads
router.post(
  '/',
  [
    body('name').trim().notEmpty().withMessage('Lead name is required'),
    body('company').trim().notEmpty().withMessage('Company is required'),
    body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
    body('phone').trim().notEmpty().withMessage('Phone is required'),
  ],
  validateRequest,
  async (req, res, next) => {
    try {
      const lead = await Lead.create({
        ...req.body,
        createdBy: req.user._id,
        timeline: [
          {
            type: 'created',
            message: `Lead created via ${req.body.source || 'Manual'}`,
            timestamp: new Date().toLocaleString(),
            actor: req.user.name,
          },
        ],
      });
      res.status(201).json({ success: true, data: lead });
    } catch (err) {
      next(err);
    }
  }
);

// GET /api/leads/:id
router.get('/:id', async (req, res, next) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ success: false, message: 'Lead not found' });
    res.json({ success: true, data: lead });
  } catch (err) {
    next(err);
  }
});

// PUT /api/leads/:id
router.put('/:id', async (req, res, next) => {
  try {
    const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!lead) return res.status(404).json({ success: false, message: 'Lead not found' });
    res.json({ success: true, data: lead });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/leads/:id/stage
router.patch('/:id/stage', async (req, res, next) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ success: false, message: 'Lead not found' });

    lead.stage = req.body.stage;
    lead.timeline.unshift({
      type: 'status',
      message: `Stage moved to ${req.body.stage}`,
      timestamp: new Date().toLocaleString(),
      actor: req.user.name,
    });
    await lead.save();
    res.json({ success: true, data: lead });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/leads/:id (Admin & Sales Manager)
router.delete('/:id', authorize('Admin', 'Sales Manager'), async (req, res, next) => {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);
    if (!lead) return res.status(404).json({ success: false, message: 'Lead not found' });
    res.json({ success: true, message: 'Lead deleted' });
  } catch (err) {
    next(err);
  }
});

export default router;
