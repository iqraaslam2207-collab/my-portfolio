import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import rateLimit from 'express-rate-limit';
import Admin from '../models/Admin.js';
import { requireAuth } from '../middleware/auth.js';
import { asyncH, email, str, ValidationError } from '../utils/validate.js';

const router = Router();
const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, standardHeaders: true, legacyHeaders: false, message: { message: 'Too many login attempts, try again later' } });

router.post(
  '/login',
  loginLimiter,
  asyncH(async (req, res) => {
    const e = email(req.body.email, 'Email', { required: true });
    const p = str(req.body.password, 'Password', { required: true, max: 200 });
    const admin = await Admin.findOne({ email: e });
    if (!admin || !(await bcrypt.compare(p, admin.passwordHash))) {
      return res.status(401).json({ message: 'Wrong email or password' });
    }
    const token = jwt.sign({ sub: admin._id.toString() }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, email: admin.email });
  })
);

router.get('/me', requireAuth, (req, res) => res.json({ email: req.admin.email }));

router.put(
  '/password',
  requireAuth,
  asyncH(async (req, res) => {
    const current = str(req.body.currentPassword, 'Current password', { required: true, max: 200 });
    const next = str(req.body.newPassword, 'New password', { required: true, min: 8, max: 200 });
    const admin = await Admin.findById(req.admin._id);
    if (!(await bcrypt.compare(current, admin.passwordHash))) throw new ValidationError('Current password is wrong');
    admin.passwordHash = await bcrypt.hash(next, 12);
    await admin.save();
    res.json({ message: 'Password changed' });
  })
);

export default router;
