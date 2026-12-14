import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';

export async function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ message: 'Login required' });
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const admin = await Admin.findById(payload.sub).select('_id email');
    if (!admin) return res.status(401).json({ message: 'Session expired, please login again' });
    req.admin = admin;
    next();
  } catch {
    return res.status(401).json({ message: 'Session expired, please login again' });
  }
}
