import { Router } from 'express';
import mongoose from 'mongoose';
import { requireAuth } from '../middleware/auth.js';
import { asyncH } from '../utils/validate.js';

// Generic CRUD router. `parse(body, isCreate)` validates and returns clean fields.
export function crudRouter(Model, parse, { sort = { order: 1, createdAt: -1 }, publicRead = true } = {}) {
  const router = Router();
  const checkId = (req, res, next) =>
    mongoose.isValidObjectId(req.params.id) ? next() : res.status(404).json({ message: 'Not found' });

  const readGuard = publicRead ? (_q, _s, n) => n() : requireAuth;

  router.get('/', readGuard, asyncH(async (_req, res) => res.json(await Model.find().sort(sort))));
  router.get('/:id', readGuard, checkId, asyncH(async (req, res) => {
    const doc = await Model.findById(req.params.id);
    if (!doc) return res.status(404).json({ message: 'Not found' });
    res.json(doc);
  }));
  router.post('/', requireAuth, asyncH(async (req, res) => {
    const doc = await Model.create(parse(req.body || {}, true));
    res.status(201).json(doc);
  }));
  router.put('/:id', requireAuth, checkId, asyncH(async (req, res) => {
    const doc = await Model.findById(req.params.id);
    if (!doc) return res.status(404).json({ message: 'Not found' });
    doc.set(parse(req.body || {}, false));
    await doc.save();
    res.json(doc);
  }));
  router.delete('/:id', requireAuth, checkId, asyncH(async (req, res) => {
    const doc = await Model.findByIdAndDelete(req.params.id);
    if (!doc) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted' });
  }));
  return router;
}
