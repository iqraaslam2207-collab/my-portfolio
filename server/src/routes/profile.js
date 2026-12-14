import { Router } from 'express';
import Profile from '../models/Profile.js';
import { requireAuth } from '../middleware/auth.js';
import { asyncH, bool, compact, email, num, str, strList, url, ValidationError } from '../utils/validate.js';

const router = Router();

export async function getProfile() {
  let p = await Profile.findOne();
  if (!p) p = await Profile.create({});
  return p;
}

router.get('/', asyncH(async (_req, res) => res.json(await getProfile())));

router.put(
  '/',
  requireAuth,
  asyncH(async (req, res) => {
    const b = req.body || {};
    const update = compact({
      name: str(b.name, 'Name', { max: 80 }),
      role: str(b.role, 'Role', { max: 80 }),
      typingRoles: strList(b.typingRoles, 'Typing roles', { maxItems: 8, maxLen: 60 }),
      intro: str(b.intro, 'Intro', { max: 300 }),
      about: str(b.about, 'About', { max: 2000 }),
      statement: str(b.statement, 'Statement', { max: 400 }),
      location: str(b.location, 'Location', { max: 80 }),
      availableForWork: bool(b.availableForWork),
      photo: url(b.photo, 'Photo'),
      cvUrl: url(b.cvUrl, 'CV link'),
      email: email(b.email, 'Email'),
      phone: str(b.phone, 'Phone', { max: 40 }),
      seoTitle: str(b.seoTitle, 'SEO title', { max: 120 }),
      seoDescription: str(b.seoDescription, 'SEO description', { max: 300 }),
    });
    if (update.name === '') throw new ValidationError('Name is required');
    if (b.accentColor !== undefined) {
      if (!/^#[0-9a-fA-F]{6}$/.test(String(b.accentColor))) throw new ValidationError('Accent color must look like #7c5cff');
      update.accentColor = b.accentColor;
    }
    if (b.socials !== undefined) {
      update.socials = compact({
        github: url(b.socials.github, 'GitHub link') ?? '',
        linkedin: url(b.socials.linkedin, 'LinkedIn link') ?? '',
        twitter: url(b.socials.twitter, 'Twitter link') ?? '',
      });
    }
    if (b.stats !== undefined) {
      if (!Array.isArray(b.stats) || b.stats.length > 4) throw new ValidationError('Stats must be a list of up to 4 items');
      update.stats = b.stats.map((s, i) => ({
        label: str(s.label, `Stat ${i + 1} label`, { required: true, max: 40 }),
        value: num(s.value, `Stat ${i + 1} value`, { min: 0, max: 100000 }) ?? 0,
        suffix: str(s.suffix, `Stat ${i + 1} suffix`, { max: 4 }) ?? '',
      }));
    }
    const p = await getProfile();
    p.set(update);
    await p.save();
    res.json(p);
  })
);

export default router;
