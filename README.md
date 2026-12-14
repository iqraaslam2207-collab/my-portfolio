# Iqra Aslam — Portfolio

A personal portfolio website with a built-in admin dashboard, built with the MERN stack. All content — profile, projects, skills, experience, and certifications — can be edited from the dashboard without touching the code.

**Live demo:** https://iqra-aslam-portfolio.vercel.app

## About

I am a BSCS student (6th semester) at Superior College, Faisalabad, and a Web Developer Intern at Corvit, where I build client websites with React, the MERN stack, and WordPress. This portfolio presents my work, skills, and experience in one place.

## Features

- Animated, responsive design with smooth scroll effects
- Project gallery with real screenshots and live links
- Skills, experience timeline, and certifications sections
- Contact form with messages saved to the database
- Admin dashboard to manage all content:
  - Profile, photo, and theme color
  - Projects, skills, experience, and certifications (add / edit / delete)
  - Contact messages (read, reply, delete)
  - Admin password and settings

## Tech Stack

- **Frontend:** React, Vite, React Router, GSAP, Framer Motion
- **Backend:** Node.js, Express, MongoDB (Mongoose)
- **Authentication:** JWT with bcrypt password hashing
- **Uploads:** Profile photo and project images (JPG/PNG/WEBP, max 2 MB, validated by file content)

## Project Structure

```
client/   React website and admin dashboard
server/   Express API and MongoDB models
tests/    API test script
```

## Getting Started

**Requirements:** Node.js 18+ and MongoDB (local, or a free MongoDB Atlas cluster).

### 1. Backend

```bash
cd server
npm install
```

Copy `server/.env.example` to `server/.env` and fill in the values:

| Variable | Description |
|---|---|
| `MONGO_URI` | MongoDB connection string, e.g. `mongodb://127.0.0.1:27017/portfolio` |
| `JWT_SECRET` | A long random string (32+ characters) |
| `ADMIN_EMAIL` | Dashboard login email |
| `ADMIN_PASSWORD` | Dashboard login password |
| `PORT` | `5000` |
| `CLIENT_URL` | Frontend URL, e.g. `http://localhost:5173` |

Then start the server:

```bash
npm run dev
```

On first run, the admin account is created from the `.env` credentials and sample content is seeded automatically.

### 2. Frontend

In a new terminal:

```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

### 3. Admin Dashboard

- Open http://localhost:5173/admin
- Log in with the `ADMIN_EMAIL` and `ADMIN_PASSWORD` from `server/.env`
- Change the password from **Settings** after your first login

> Note: `ADMIN_PASSWORD` is only used to create the admin account on first run. Later password changes are made from Settings.

## Production Build

```bash
cd client && npm run build
cd ../server && npm start
```

When `client/dist` exists, the Express server also serves the website, so everything runs on http://localhost:5000.

## Deployment

1. **Database — MongoDB Atlas:** Create a free cluster and a database user, allow network access, and copy the connection string.
2. **Backend — Render:** New Web Service with root directory `server`, build command `npm install`, start command `npm start`. Add the `.env` variables, with `CLIENT_URL` set to your Vercel URL.
3. **Frontend — Vercel:** Root directory `client`, framework Vite. Set `VITE_API_URL` to your Render URL. `client/vercel.json` is included so page refreshes do not return 404.

> Render's free plan does not keep uploaded images permanently. For lasting images, attach a Render Disk or paste an image URL (for example from Cloudinary) in the dashboard.

## Tests

With the server running:

```bash
node tests/api-test.mjs
```

This checks login, profile, skills, projects, experience, messages, uploads, and password change. Test credentials are read from the `ADMIN_EMAIL` and `ADMIN_PASSWORD` environment variables.

## Security

- All admin routes require a JWT token
- Passwords are hashed with bcrypt
- Login and contact form are rate-limited
- Uploads accept only real JPG/PNG/WEBP files (checked by content), max 2 MB
- Inputs are validated and unsafe links (such as `javascript:` URLs) are rejected

## Contact

- **Email:** iqraaslam2207@gmail.com
- **GitHub:** https://github.com/iqraaslam2207-collab
- **Portfolio:** https://iqra-aslam-portfolio.vercel.app
