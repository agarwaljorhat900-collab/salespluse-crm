import express from 'express';
import { body } from 'express-validator';
import { protect } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';
import Note from '../models/Note.js';

const router = express.Router();
router.use(protect);

// GET /api/notes?entityType=Lead&entityId=...
router.get('/', async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.entityType) filter.entityType = req.query.entityType;
    if (req.query.entityId) filter.entityId = req.query.entityId;

    const notes = await Note.find(filter).sort('-createdAt');
    res.json({ success: true, data: notes });
  } catch (err) {
    next(err);
  }
});

// POST /api/notes
router.post(
  '/',
  [
    body('entityType').isIn(['Lead', 'Customer', 'Deal']),
    body('entityId').notEmpty(),
    body('content').trim().notEmpty().withMessage('Note content is required'),
  ],
  validateRequest,
  async (req, res, next) => {
    try {
      const note = await Note.create({
        ...req.body,
        author: req.user.name,
        createdBy: req.user._id,
      });
      res.status(201).json({ success: true, data: note });
    } catch (err) {
      next(err);
    }
  }
);

// DELETE /api/notes/:id
router.delete('/:id', async (req, res, next) => {
  try {
    const note = await Note.findByIdAndDelete(req.params.id);
    if (!note) return res.status(404).json({ success: false, message: 'Note not found' });
    res.json({ success: true, message: 'Note deleted' });
  } catch (err) {
    next(err);
  }
});

export default router;
