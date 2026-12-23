import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    company: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    value: { type: Number, default: 0, min: 0 },
    stage: {
      type: String,
      enum: ['New', 'Contacted', 'Qualified', 'Proposal', 'Negotiation', 'Won', 'Lost'],
      default: 'New',
    },
    priority: {
      type: String,
      enum: ['High', 'Medium', 'Low'],
      default: 'Medium',
    },
    owner: { type: String, default: 'Riya Sharma' },
    source: {
      type: String,
      enum: ['Website', 'Facebook', 'Instagram', 'WhatsApp', 'Referral', 'Manual'],
      default: 'Website',
    },
    nextFollowUp: { type: String, default: 'Tomorrow, 10:00 AM' },
    lastContacted: { type: String, default: 'Just now' },
    whatsappSent: { type: Boolean, default: false },
    tags: [{ type: String }],
    timeline: [
      {
        type: { type: String, default: 'created' },
        message: String,
        timestamp: String,
        actor: String,
      },
    ],
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

export default mongoose.model('Lead', leadSchema);
