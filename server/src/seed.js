import bcrypt from 'bcryptjs';
import Admin from './models/Admin.js';
import Skill from './models/Skill.js';
import Project from './models/Project.js';
import Experience from './models/Experience.js';
import Certification from './models/Certification.js';
import { getProfile } from './routes/profile.js';

export async function seed() {
  // Admin from .env (only created once; change password later from Settings)
  const email = (process.env.ADMIN_EMAIL || '').toLowerCase().trim();
  const password = process.env.ADMIN_PASSWORD || '';
  if (!email || !password) throw new Error('ADMIN_EMAIL and ADMIN_PASSWORD must be set in .env');
  if (!(await Admin.exists({}))) {
    await Admin.create({ email, passwordHash: await bcrypt.hash(password, 12) });
    console.log(`Admin account created: ${email}`);
  }

  await getProfile();

  if ((await Skill.countDocuments()) === 0) {
    const skills = [
      ['HTML5', 'Frontend', 'html'], ['CSS3', 'Frontend', 'css'], ['JavaScript', 'Frontend', 'javascript'], ['React.js', 'Frontend', 'react'],
      ['Tailwind CSS', 'Frontend', 'tailwind'], ['Responsive Design', 'Frontend', 'zap'],
      ['Node.js', 'Backend', 'node'], ['Express.js', 'Backend', 'express'], ['REST APIs', 'Backend', 'api'], ['PHP (basic)', 'Backend', 'php'],
      ['MongoDB', 'Database', 'mongodb'], ['MySQL', 'Database', 'mysql'],
      ['WordPress', 'Tools', 'wordpress'], ['Git', 'Tools', 'git'], ['GitHub', 'Tools', 'github'], ['Vercel', 'Tools', 'vercel'],
    ];
    await Skill.insertMany(skills.map(([name, category, icon], i) => ({ name, category, icon, order: i })));
  }

  if ((await Project.countDocuments()) === 0) {
    const gh = 'https://github.com/iqraaslam2207-collab';
    await Project.insertMany([
      {
        title: 'Teqtronics Website',
        shortDescription: 'Live company website I built during my internship at CORVIT Faisalabad.',
        description: 'A responsive business website for Teqtronics, built as a CORVIT client project and live at teqtronics.com.\n\nThe home page introduces the Teqtronics Training Program, which teaches digital skills to youth, freelancers, students and women. It has Enroll Now and Contact buttons, a training banner slider and partner logos, with pages for About Us, Trainings, Enroll, Services, NAVTTC, Contact and Our Team.',
        tags: ['Client Work', 'Responsive'],
        liveUrl: 'https://www.teqtronics.com',
        featured: true,
        order: 1,
      },
      {
        title: 'Daraz Clone',
        shortDescription: 'Online shop with search, flash sale, cart and English/Urdu language switch.',
        description: 'A Daraz-style e-commerce site with product search, a flash sale section, a working cart and an English/Urdu toggle, built with an Express and MongoDB backend.',
        tags: ['React', 'Express', 'MongoDB'],
        liveUrl: 'https://daraz-clone-sand.vercel.app',
        codeUrl: `${gh}/daraz-clone`,
        featured: true,
        order: 2,
      },
      {
        title: 'Wondrazone',
        shortDescription: 'Multi-vendor e-commerce site for a client, with vendor, admin and moderator areas.',
        description: 'A multi-vendor shop built at CORVIT for a client, with React and Vite on the frontend and a PHP backend. Vendors manage their own shops, while admins and moderators have their own protected areas.\n\nThis is client work, so there is no public link yet.',
        tags: ['React', 'Vite', 'PHP', 'Client Work'],
        featured: true,
        order: 3,
      },
      {
        title: 'Roamify Travels',
        shortDescription: 'Travel agency website with tour pages and a booking form.',
        description: 'A modern travel agency site built with Next.js and Tailwind CSS, including a booking form.',
        tags: ['Next.js', 'Tailwind'],
        liveUrl: 'https://roamify-travels-alpha.vercel.app',
        codeUrl: `${gh}/roamify-travels`,
        order: 4,
      },
      {
        title: 'Canva Pro',
        shortDescription: 'Canva-style design studio where a layout can be started, moved and resized.',
        description: 'A browser design studio inspired by Canva. Start a layout, then drag, move and resize elements on the canvas.',
        tags: ['React', 'Canvas'],
        liveUrl: 'https://canva-pro-one.vercel.app',
        codeUrl: `${gh}/canva-pro`,
        order: 5,
      },
      {
        title: 'Nestora Design',
        shortDescription: 'Studio website built with React.',
        description: 'A React website for a design studio with clean sections and smooth layouts.',
        tags: ['React', 'Responsive'],
        liveUrl: 'https://nestora-design.vercel.app',
        codeUrl: `${gh}/Nestora-Design`,
        order: 6,
      },
      {
        title: 'Amazon Shop',
        shortDescription: 'Amazon-style e-commerce clone with a Node.js and MongoDB backend.',
        description: 'An e-commerce clone built with React, Tailwind CSS, Node.js, Express and MongoDB.',
        tags: ['React', 'Tailwind', 'Express', 'MongoDB'],
        codeUrl: `${gh}/amazon-shop`,
        order: 7,
      },
    ]);
  }

  if ((await Experience.countDocuments()) === 0) {
    await Experience.insertMany([
      {
        title: 'Web Developer Intern', company: 'CORVIT', location: 'Faisalabad', startDate: 'Sep 2026', endDate: 'Present', order: 1,
        description: 'Worked on the CORVIT Faisalabad website and fixed layout and display problems on live pages. Built the Teqtronics website, the Wondrazone multi-vendor e-commerce site and a WordPress site for a baby tailoring business. Now building the ISD Trainings & Solutions website.',
      },
      {
        title: 'Web Developer (Local Projects)', company: 'Local projects', location: 'Faisalabad', startDate: 'Jul 2025', endDate: 'Aug 2026', order: 2,
        description: 'Built small websites for friends, family and referral clients, from the first layout to a finished page. Set up WordPress sites and simple MERN backends when a project needed them.',
      },
      {
        title: 'BS Computer Science', company: 'Superior College (Gomal University)', location: 'Faisalabad', startDate: 'Aug 2023', endDate: 'Present', order: 3,
        description: 'Software engineering and computer science, with front-end development, responsive layouts and backend basics (Node.js, Express, MongoDB, REST APIs, WordPress).',
      },
    ]);
  }

  if ((await Certification.countDocuments()) === 0) {
    await Certification.insertMany([
      { title: 'Full Stack Development with MERN', issuer: 'DigiSkills', date: '', order: 1 },
      { title: 'Front-End Software Engineering Job Simulation', issuer: 'Skyscanner via Forage', date: 'Jul 2026', order: 2 },
      { title: 'AI for Social Impact', issuer: 'Asian Development Bank Institute', date: 'Jul 2026', order: 3 },
    ]);
  }
}
