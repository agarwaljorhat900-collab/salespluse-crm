import mongoose from 'mongoose';

const fileRecordSchema = new mongoose.Schema(
  {
    entityType: { type: String, enum: ['Lead', 'Customer', 'Deal'], required: true },
    entityId: { type: String, required: true },
    originalName: { type: String, required: true },
    filename: { type: String, required: true },
    mimeType: { type: String, required: true },
    sizeBytes: { type: Number, required: true },
    url: { type: String, required: true },
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

export default mongoose.model('FileRecord', fileRecordSchema);
