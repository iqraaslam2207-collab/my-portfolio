import Skill, { SKILL_CATEGORIES } from '../models/Skill.js';
import Project from '../models/Project.js';
import Experience from '../models/Experience.js';
import Certification from '../models/Certification.js';
import { crudRouter } from './crud.js';
import { bool, compact, num, str, strList, url, ValidationError } from '../utils/validate.js';

export const skillsRouter = crudRouter(Skill, (b, isCreate) => {
  if (b.category !== undefined && !SKILL_CATEGORIES.includes(b.category)) {
    throw new ValidationError(`Category must be one of: ${SKILL_CATEGORIES.join(', ')}`);
  }
  if (isCreate && !b.category) throw new ValidationError('Category is required');
  return compact({
    name: str(b.name, 'Skill name', { required: isCreate, max: 40 }),
    category: b.category,
    level: num(b.level, 'Level', { min: 0, max: 100 }),
    icon: str(b.icon, 'Icon', { max: 40 }),
    order: num(b.order, 'Order', { min: -1000, max: 1000 }),
  });
}, { sort: { category: 1, order: 1, createdAt: 1 } });

export const projectsRouter = crudRouter(Project, (b, isCreate) =>
  compact({
    title: str(b.title, 'Title', { required: isCreate, max: 100 }),
    shortDescription: str(b.shortDescription, 'Short description', { required: isCreate, max: 220 }),
    description: str(b.description, 'Description', { max: 5000 }),
    image: url(b.image, 'Image'),
    tags: strList(b.tags, 'Tags', { maxItems: 12, maxLen: 30 }),
    liveUrl: url(b.liveUrl, 'Live link'),
    codeUrl: url(b.codeUrl, 'Code link'),
    featured: bool(b.featured),
    order: num(b.order, 'Order', { min: -1000, max: 1000 }),
  })
);

export const experienceRouter = crudRouter(Experience, (b, isCreate) =>
  compact({
    title: str(b.title, 'Job title', { required: isCreate, max: 100 }),
    company: str(b.company, 'Company', { required: isCreate, max: 100 }),
    location: str(b.location, 'Location', { max: 100 }),
    startDate: str(b.startDate, 'Start date', { required: isCreate, max: 30 }),
    endDate: str(b.endDate, 'End date', { max: 30 }),
    description: str(b.description, 'Description', { max: 1500 }),
    order: num(b.order, 'Order', { min: -1000, max: 1000 }),
  })
);

export const certificationsRouter = crudRouter(Certification, (b, isCreate) =>
  compact({
    title: str(b.title, 'Title', { required: isCreate, max: 120 }),
    issuer: str(b.issuer, 'Issued by', { required: isCreate, max: 120 }),
    date: str(b.date, 'Date', { max: 30 }),
    url: url(b.url, 'Certificate link'),
    order: num(b.order, 'Order', { min: -1000, max: 1000 }),
  })
);
