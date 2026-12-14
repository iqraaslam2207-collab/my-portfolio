import mongoose from 'mongoose';

export const SKILL_CATEGORIES = ['Frontend', 'Backend', 'Database', 'Tools'];

const skillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 40 },
    category: { type: String, enum: SKILL_CATEGORIES, required: true },
    level: { type: Number, min: 0, max: 100, default: 80 },
    icon: { type: String, trim: true, maxlength: 40, default: '' },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Skill', skillSchema);
