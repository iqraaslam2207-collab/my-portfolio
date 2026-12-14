import { Router } from 'express';
import mongoose from 'mongoose';
import rateLimit from 'express-rate-limit';
import Message from '../models/Message.js';
import { requireAuth } from '../middleware/auth.js';
import { asyncH, email, str } from '../utils/validate.js';

const router = Router();
const contactLimiter = rateLimit({ windowMs: 10 * 60 * 1000, limit: 10, standardHeaders: true, legacyHeaders: false, message: { message: 'Too many messages, please try again later' } });

router.post(
  '/',
  contactLimiter,
  asyncH(async (req, res) => {
    const b = req.body || {};
    if (b.website) return res.status(201).json({ message: 'Thanks! Your message has been sent.' }); // honeypot
    await Message.create({
      name: str(b.name, 'Name', { required: true, min: 2, max: 80 }),
      email: email(b.email, 'Email', { required: true }),
      message: str(b.message, 'Message', { required: true, min: 10, max: 3000 }),
    });
    res.status(201).json({ message: 'Thanks! Your message has been sent.' });
  })
);

router.get('/', requireAuth, asyncH(async (_req, res) => res.json(await Message.find().sort({ createdAt: -1 }))));

router.patch(
  '/:id/read',
  requireAuth,
  asyncH(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ message: 'Not found' });
    const msg = await Message.findByIdAndUpdate(req.params.id, { read: req.body?.read !== false }, { new: true });
    if (!msg) return res.status(404).json({ message: 'Not found' });
    res.json(msg);
  })
);

router.delete(
  '/:id',
  requireAuth,
  asyncH(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ message: 'Not found' });
    const msg = await Message.findByIdAndDelete(req.params.id);
    if (!msg) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted' });
  })
);

export default router;
