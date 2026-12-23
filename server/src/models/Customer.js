import mongoose from 'mongoose';

const customerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    company: { type: String, required: true, trim: true },
    industry: { type: String, default: 'SaaS' },
    website: { type: String, default: '' },
    companySize: { type: String, default: '10–50 employees' },
    taxId: { type: String, default: 'Pending' },
    status: {
      type: String,
      enum: ['Active', 'Onboarding', 'At Risk', 'VIP'],
      default: 'Active',
    },
    lifetimeValue: { type: Number, default: 0, min: 0 },
    accountOwner: { type: String, default: 'Riya Sharma' },
    lastInteraction: { type: String, default: 'Just now' },
    tags: [{ type: String }],
    address: {
      street: { type: String, default: '' },
      city: { type: String, default: '' },
      state: { type: String, default: '' },
      postalCode: { type: String, default: '' },
      country: { type: String, default: '' },
    },
    contacts: [
      {
        name: String,
        role: String,
        email: String,
        phone: String,
        isPrimary: Boolean,
      },
    ],
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

export default mongoose.model('Customer', customerSchema);
