import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    leadName: { type: String, required: true, trim: true },
    dueDate: { type: String, required: true },
    dueTime: { type: String, default: '10:00 AM' },
    type: {
      type: String,
      enum: ['Call', 'Meeting', 'Email', 'WhatsApp', 'Reminder'],
      default: 'Call',
    },
    status: {
      type: String,
      enum: ['Pending', 'Completed', 'Overdue'],
      default: 'Pending',
    },
    priority: {
      type: String,
      enum: ['Low', 'Medium', 'High'],
      default: 'Medium',
    },
    completed: { type: Boolean, default: false },
    notes: { type: String, default: '' },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

export default mongoose.model('Task', taskSchema);
