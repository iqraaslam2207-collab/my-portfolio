import mongoose from 'mongoose';

const experienceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 100 },
    company: { type: String, required: true, trim: true, maxlength: 100 },
    location: { type: String, trim: true, maxlength: 100, default: '' },
    startDate: { type: String, required: true, trim: true, maxlength: 30 },
    endDate: { type: String, trim: true, maxlength: 30, default: 'Present' },
    description: { type: String, trim: true, maxlength: 1500, default: '' },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Experience', experienceSchema);
