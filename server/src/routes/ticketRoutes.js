import { Router } from 'express';
import { listTickets, getTicket, createTicket, updateTicket, agents, analytics } from '../controllers/ticketController.js';
import { protect, agentOnly } from '../middleware/auth.js';
const router = Router();
router.use(protect);
router.get('/analytics', analytics); router.get('/agents', agentOnly, agents);
router.route('/').get(listTickets).post(createTicket);
router.route('/:id').get(getTicket).patch(updateTicket);
export default router;
