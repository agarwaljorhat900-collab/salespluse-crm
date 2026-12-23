import mongoose from 'mongoose';

const noteSchema = new mongoose.Schema(
  {
    entityType: { type: String, enum: ['Lead', 'Customer', 'Deal'], required: true },
    entityId: { type: String, required: true },
    content: { type: String, required: true, trim: true },
    author: { type: String, required: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

export default mongoose.model('Note', noteSchema);
