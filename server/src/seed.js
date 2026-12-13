import 'dotenv/config';
import { connectDB } from './config/db.js';
import User from './models/User.js';
import Ticket from './models/Ticket.js';
await connectDB();
await User.deleteMany({ email: { $in: ['agent@demo.com', 'customer@demo.com'] } });
const agent = await User.create({ name: 'Alex Morgan', email: 'agent@demo.com', password: 'Agent1234', role: 'agent' });
const customer = await User.create({ name: 'Jamie Lee', email: 'customer@demo.com', password: 'Customer1234', role: 'customer' });
await Ticket.deleteMany({ customer: customer._id });
const samples = [
 ['Unable to access my account', 'I reset my password but still cannot sign in to my account.', 'High', 'Account', 'Open'],
 ['Payment was charged twice', 'I can see two charges for the same monthly subscription.', 'Urgent', 'Billing', 'In Progress'],
 ['Dashboard is loading slowly', 'The dashboard takes over 30 seconds to load on my browser.', 'Medium', 'Technical', 'Awaiting Customer'],
 ['Update my profile email', 'I would like to change the email address associated with my profile.', 'Low', 'General', 'Resolved']
];
await Ticket.insertMany(samples.map(([title, description, priority, category, status]) => ({ title, description, priority, category, status, customer: customer._id, assignedAgent: agent._id, history: [{ actor: customer._id, actorName: customer.name, action: 'Ticket created', to: 'Open' }] })));
console.log('Seed complete. Agent: agent@demo.com / Agent1234 | Customer: customer@demo.com / Customer1234');
process.exit(0);
