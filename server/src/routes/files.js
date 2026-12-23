import express from 'express';
import { protect } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import FileRecord from '../models/FileRecord.js';

const router = express.Router();
router.use(protect);

// GET /api/files?entityType=Lead&entityId=...
router.get('/', async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.entityType) filter.entityType = req.query.entityType;
    if (req.query.entityId) filter.entityId = req.query.entityId;
    const files = await FileRecord.find(filter).sort('-createdAt');
    res.json({ success: true, data: files });
  } catch (err) {
    next(err);
  }
});

// POST /api/files/upload
router.post('/upload', upload.single('file'), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }
    const { entityType = 'Lead', entityId = 'general' } = req.body;
    const record = await FileRecord.create({
      entityType,
      entityId,
      originalName: req.file.originalname,
      filename: req.file.filename,
      mimeType: req.file.mimetype,
      sizeBytes: req.file.size,
      url: `/uploads/${req.file.filename}`,
      uploadedBy: req.user._id,
    });
    res.status(201).json({ success: true, data: record });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/files/:id
router.delete('/:id', async (req, res, next) => {
  try {
    const file = await FileRecord.findByIdAndDelete(req.params.id);
    if (!file) return res.status(404).json({ success: false, message: 'File not found' });
    res.json({ success: true, message: 'File record deleted' });
  } catch (err) {
    next(err);
  }
});

export default router;
