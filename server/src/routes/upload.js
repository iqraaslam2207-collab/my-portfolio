import { Router } from 'express';
import fs from 'fs';
import { requireAuth } from '../middleware/auth.js';
import { upload, verifyImageBytes } from '../middleware/upload.js';

const router = Router();

router.post('/', requireAuth, (req, res, next) => {
  upload.single('image')(req, res, (err) => {
    if (err) {
      if (err.code === 'LIMIT_FILE_SIZE') return res.status(400).json({ message: 'Image must be 2MB or smaller' });
      return res.status(err.status || 400).json({ message: err.message || 'Upload failed' });
    }
    if (!req.file) return res.status(400).json({ message: 'Please choose an image' });
    if (!verifyImageBytes(req.file.path)) {
      fs.unlink(req.file.path, () => {});
      return res.status(400).json({ message: 'This file is not a real JPG, PNG or WEBP image' });
    }
    res.status(201).json({ url: `/uploads/${req.file.filename}` });
  });
});

export default router;
