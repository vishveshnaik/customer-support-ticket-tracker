import Ticket from '../models/Ticket.js';
import User from '../models/User.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const populate = q => q.populate('customer', 'name email').populate('assignedAgent', 'name email').populate('history.actor', 'name role').populate('comments.author', 'name role');
const isAgent = req => req.user.role === 'agent';
const visibleQuery = req => isAgent(req) ? {} : { customer: req.user._id };

export const listTickets = asyncHandler(async (req, res) => {
  const { status, priority, category, assignee, search, page = 1, limit = 10 } = req.query;
  const filter = { ...visibleQuery(req) };
  if (status) filter.status = status; if (priority) filter.priority = priority; if (category) filter.category = category;
  if (isAgent(req) && assignee) filter.assignedAgent = assignee === 'unassigned' ? null : assignee;
  if (search) filter.$or = [{ title: { $regex: search, $options: 'i' } }, { description: { $regex: search, $options: 'i' } }];
  const p = Math.max(1, Number(page) || 1), l = Math.min(50, Math.max(1, Number(limit) || 10));
  const [tickets, total] = await Promise.all([populate(Ticket.find(filter).sort({ updatedAt: -1 }).skip((p - 1) * l).limit(l)), Ticket.countDocuments(filter)]);
  res.json({ tickets, pagination: { page: p, limit: l, total, pages: Math.ceil(total / l) } });
});
export const getTicket = asyncHandler(async (req, res) => {
  const ticket = await populate(Ticket.findOne({ _id: req.params.id, ...visibleQuery(req) }));
  if (!ticket) return res.status(404).json({ message: 'Ticket not found' }); res.json({ ticket });
});
export const createTicket = asyncHandler(async (req, res) => {
  const { title, description, priority = 'Medium', category = 'General' } = req.body;
  if (!title?.trim() || !description?.trim()) return res.status(400).json({ message: 'Title and description are required' });
  const ticket = await Ticket.create({ title, description, priority, category, customer: isAgent(req) && req.body.customerId ? req.body.customerId : req.user._id, history: [{ actor: req.user._id, actorName: req.user.name, action: 'Ticket created', to: 'Open' }] });
  res.status(201).json({ ticket: await populate(Ticket.findById(ticket._id)) });
});
export const updateTicket = asyncHandler(async (req, res) => {
  const ticket = await Ticket.findOne({ _id: req.params.id, ...visibleQuery(req) });
  if (!ticket) return res.status(404).json({ message: 'Ticket not found' });
  if (!isAgent(req) && Object.keys(req.body).some(k => !['comment'].includes(k))) return res.status(403).json({ message: 'Customers cannot modify ticket fields' });
  const allowed = ['title', 'description', 'priority', 'status', 'category', 'assignedAgent'];
  for (const key of allowed) if (isAgent(req) && req.body[key] !== undefined) {
    const old = key === 'assignedAgent' ? String(ticket[key] || '') : String(ticket[key]);
    const value = req.body[key] === '' ? null : req.body[key];
    if (old !== String(value ?? '')) { ticket[key] = value; ticket.history.push({ actor: req.user._id, actorName: req.user.name, action: `${key} updated`, from: old || 'Unassigned', to: String(value ?? 'Unassigned') }); }
  }
  if (req.body.comment?.trim()) ticket.comments.push({ author: req.user._id, authorName: req.user.name, body: req.body.comment.trim() });
  await ticket.save(); res.json({ ticket: await populate(Ticket.findById(ticket._id)) });
});
export const agents = asyncHandler(async (req, res) => { const users = await User.find({ role: 'agent' }).select('name email'); res.json({ agents: users }); });
export const analytics = asyncHandler(async (req, res) => {
  const match = visibleQuery(req);
  const [total, statuses, categories, priorities] = await Promise.all([Ticket.countDocuments(match), Ticket.aggregate([{ $match: match }, { $group: { _id: '$status', count: { $sum: 1 } } }]), Ticket.aggregate([{ $match: match }, { $group: { _id: '$category', count: { $sum: 1 } } }]), Ticket.aggregate([{ $match: match }, { $group: { _id: '$priority', count: { $sum: 1 } } }])]);
  res.json({ total, statuses, categories, priorities });
});
