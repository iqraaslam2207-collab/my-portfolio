import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 100 },
    shortDescription: { type: String, required: true, trim: true, maxlength: 220 },
    description: { type: String, trim: true, maxlength: 5000, default: '' },
    image: { type: String, default: '' },
    tags: { type: [String], default: [] },
    liveUrl: { type: String, trim: true, maxlength: 500, default: '' },
    codeUrl: { type: String, trim: true, maxlength: 500, default: '' },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Project', projectSchema);
