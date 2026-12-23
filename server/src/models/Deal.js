import mongoose from 'mongoose';

const dealSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    customer: { type: String, required: true, trim: true },
    company: { type: String, required: true, trim: true },
    value: { type: Number, required: true, min: 0 },
    probability: { type: Number, default: 25, min: 0, max: 100 },
    expectedCloseDate: { type: String, default: 'TBD' },
    owner: { type: String, default: 'Riya Sharma' },
    notes: { type: String, default: '' },
    stage: {
      type: String,
      enum: ['New', 'Qualified', 'Proposal', 'Negotiation', 'Won', 'Lost'],
      default: 'New',
    },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

export default mongoose.model('Deal', dealSchema);
