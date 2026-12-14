import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import authRoutes from './routes/auth.js';
import profileRoutes from './routes/profile.js';
import messageRoutes from './routes/messages.js';
import uploadRoutes from './routes/upload.js';
import { skillsRouter, projectsRouter, experienceRouter, certificationsRouter } from './routes/resources.js';
import { UPLOAD_DIR } from './middleware/upload.js';
import { seed } from './seed.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

for (const key of ['MONGO_URI', 'JWT_SECRET', 'ADMIN_EMAIL', 'ADMIN_PASSWORD']) {
  if (!process.env[key]) {
    console.error(`Missing ${key} in .env (copy .env.example to .env and fill it)`);
    process.exit(1);
  }
}

const app = express();
app.set('trust proxy', 1);
const origins = (process.env.CLIENT_URL || 'http://localhost:5173').split(',').map((s) => s.trim());
app.use(cors({ origin: origins }));
app.use(express.json({ limit: '200kb' }));
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  next();
});

app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.use('/api/auth', authRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/skills', skillsRouter);
app.use('/api/projects', projectsRouter);
app.use('/api/experience', experienceRouter);
app.use('/api/certifications', certificationsRouter);
app.use('/api/messages', messageRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/uploads', express.static(UPLOAD_DIR, { maxAge: '7d' }));

// Optional: serve the built React app from the same server (npm run build in /client)
const clientDist = path.resolve(__dirname, '../../client/dist');
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get(/^\/(?!api|uploads).*/, (_req, res) => res.sendFile(path.join(clientDist, 'index.html')));
}

app.use('/api', (_req, res) => res.status(404).json({ message: 'Route not found' }));

// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  if (err.name === 'ValidationError' && err.errors) {
    return res.status(400).json({ message: Object.values(err.errors)[0].message });
  }
  if (err.type === 'entity.parse.failed') return res.status(400).json({ message: 'Invalid JSON' });
  const status = err.status || 500;
  if (status >= 500) console.error(err);
  res.status(status).json({ message: status >= 500 ? 'Server error' : err.message });
});

const PORT = process.env.PORT || 5000;

export async function start(mongoUri = process.env.MONGO_URI) {
  await mongoose.connect(mongoUri);
  console.log('MongoDB connected');
  await seed();
  return app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  start().catch((err) => {
    console.error('Failed to start:', err.message);
    process.exit(1);
  });
}

export default app;
