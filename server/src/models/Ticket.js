import mongoose from 'mongoose';

const ticketSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 140 },
  description: { type: String, required: true, trim: true, maxlength: 10000 },
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  priority: { type: String, enum: ['Low', 'Medium', 'High', 'Urgent'], default: 'Medium' },
  status: { type: String, enum: ['Open', 'In Progress', 'Awaiting Customer', 'Resolved', 'Closed'], default: 'Open', index: true },
  category: { type: String, enum: ['Billing', 'Technical', 'Account', 'General'], default: 'General', index: true },
  assignedAgent: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null, index: true },
  history: [{ actor: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, actorName: String, action: String, from: String, to: String, createdAt: { type: Date, default: Date.now } }],
  comments: [{ author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, authorName: String, body: { type: String, required: true, maxlength: 3000 }, createdAt: { type: Date, default: Date.now } }]
}, { timestamps: true });
ticketSchema.index({ title: 'text', description: 'text' });
export default mongoose.model('Ticket', ticketSchema);
