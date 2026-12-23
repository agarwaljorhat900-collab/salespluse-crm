import express from 'express';
import { body } from 'express-validator';
import { protect } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';
import Task from '../models/Task.js';
import { buildQueryOptions } from '../utils/apiFeatures.js';

const router = express.Router();
router.use(protect);

// GET /api/tasks
router.get('/', async (req, res, next) => {
  try {
    const { filter, page, limit, skip, sort } = buildQueryOptions(
      req.query,
      ['title', 'leadName'],
      ['type', 'status', 'priority']
    );

    const [tasks, total] = await Promise.all([
      Task.find(filter).sort(sort).skip(skip).limit(limit),
      Task.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: tasks,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/tasks
router.post(
  '/',
  [
    body('title').trim().notEmpty().withMessage('Task title is required'),
    body('leadName').trim().notEmpty().withMessage('Related lead/customer is required'),
    body('dueDate').notEmpty().withMessage('Due date is required'),
  ],
  validateRequest,
  async (req, res, next) => {
    try {
      const task = await Task.create({
        ...req.body,
        completed: req.body.status === 'Completed',
        assignedTo: req.user._id,
      });
      res.status(201).json({ success: true, data: task });
    } catch (err) {
      next(err);
    }
  }
);

// PATCH /api/tasks/:id/status
router.patch('/:id/status', async (req, res, next) => {
  try {
    const { status } = req.body;
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { status, completed: status === 'Completed' },
      { new: true, runValidators: true }
    );
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    res.json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/tasks/:id
router.delete('/:id', async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    res.json({ success: true, message: 'Task deleted' });
  } catch (err) {
    next(err);
  }
});

export default router;
