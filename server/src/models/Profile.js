import mongoose from 'mongoose';

const statSchema = new mongoose.Schema(
  { label: { type: String, trim: true, maxlength: 40 }, value: { type: Number, min: 0, max: 100000 }, suffix: { type: String, trim: true, maxlength: 4, default: '+' } },
  { _id: false }
);

const profileSchema = new mongoose.Schema(
  {
    name: { type: String, default: 'Iqra Aslam', trim: true, maxlength: 80 },
    role: { type: String, default: 'Frontend & MERN Developer', trim: true, maxlength: 80 },
    // extra roles shown in the typing effect
    typingRoles: { type: [String], default: ['Frontend Developer', 'MERN Stack Developer', 'React Developer', 'WordPress Developer'] },
    intro: {
      type: String,
      trim: true,
      maxlength: 300,
      default: 'I build clean, responsive websites and web apps with React, the MERN stack and WordPress.',
    },
    about: {
      type: String,
      trim: true,
      maxlength: 2000,
      default:
        "Hi! I'm Iqra, a web developer from Faisalabad, Pakistan. I'm in the 6th semester of my BS Computer Science at Gomal University (Superior College, Faisalabad) and I work as a Web Developer Intern at CORVIT Faisalabad.\n\nAt CORVIT I have built the Teqtronics website, a multi-vendor e-commerce site called Wondrazone, a WordPress site for a baby tailoring business, and I'm now building the ISD Trainings & Solutions website. I love turning a design into a fast, responsive page and I'm always learning something new.",
    },
    // big serif statement in the intro section (words between *stars* turn rose)
    statement: {
      type: String,
      trim: true,
      maxlength: 400,
      default: "I'm Iqra, a frontend & MERN developer turning designs into *fast, responsive* websites, from the database to the last pixel.",
    },
    location: { type: String, default: 'Faisalabad, Pakistan', trim: true, maxlength: 80 },
    availableForWork: { type: Boolean, default: true },
    photo: { type: String, default: '' },
    cvUrl: { type: String, default: '', trim: true, maxlength: 500 },
    email: { type: String, default: 'iqraaslam2207@gmail.com', trim: true, maxlength: 120 },
    phone: { type: String, default: '', trim: true, maxlength: 40 },
    socials: {
      github: { type: String, default: 'https://github.com/iqraaslam2207-collab', trim: true, maxlength: 300 },
      linkedin: { type: String, default: '', trim: true, maxlength: 300 },
      twitter: { type: String, default: '', trim: true, maxlength: 300 },
    },
    stats: {
      type: [statSchema],
      default: [
        { label: 'Projects Built', value: 10, suffix: '+' },
        { label: 'Client Websites', value: 4, suffix: '' },
        { label: 'Internship', value: 1, suffix: '' },
      ],
    },
    accentColor: { type: String, default: '#E8A0B4', match: /^#[0-9a-fA-F]{6}$/ },
    seoTitle: { type: String, default: 'Iqra Aslam | Frontend & MERN Developer', trim: true, maxlength: 120 },
    seoDescription: {
      type: String,
      default: 'Portfolio of Iqra Aslam, a Frontend & MERN developer from Faisalabad, Pakistan, building React, MERN and WordPress websites.',
      trim: true,
      maxlength: 300,
    },
  },
  { timestamps: true }
);

export default mongoose.model('Profile', profileSchema);
