# Iqra Aslam — Portfolio + Admin Dashboard

Dark charcoal-plum + soft rose pink (#E8A0B4) portfolio, elegant serif (Playfair Display) with arch-framed portrait — Iqra ka apna design, teesre wale se bilkul alag (no condensed caps, no giant name, no count loader, no orbit, no pinned work).

**Sections:** short intro (serif naam rising + rose line, ~1.2s) → pill nav (IQRA *Aslam*) → split hero (serif "Frontend & *MERN* Developer", typewriter, arch photo) → About (arch photo, word-by-word statement, stats 10+/4/1) → Work (horizontal scroll gallery, asli screenshots; Wondrazone private card; phone par vertical cards) → Skills (grouped pill rows + serif marquee) → Journey (vertical timeline, rose dots) → Credentials (numbers + saaf certificate list) → Contact (dark, serif "Let's *talk*", arch photo, email ek line mein) → footer serif wordmark. Photo har arch mein narmi se parallax/crossfade karti hai, desktop aur phone dono par.

> **Photo note:** abhi jo photo lagi hai (`client/src/assets/portrait-sample.webp`, black niqab + rose blazer wali larki) wo **sample AI image hai, koi asli insaan nahi**. Apni photo lagane ke 2 tareeqe:
> 1. Dashboard → **Profile** → Photo upload (best: background-removed PNG/WEBP, seedhi khari portrait).
> 2. Ya file `client/src/assets/portrait-sample.webp` ko apni photo se replace kar dein (same naam).
>
> **About statement:** Dashboard → Profile → "Big statement". Jo words `*stars*` mein likhein wo italic rose ho jate hain, jaise `*fast, responsive*`.

Iqra ki asli details (CV se) pehle se bhari hui hain: projects, experience, skills, certifications.
Sab kuch (naam, photo, about, skills, projects, experience, certifications, theme color) dashboard se badla ja sakta hai. Code chhoone ki zaroorat nahi.

- **Frontend:** React + Vite + GSAP/Framer Motion (animations) + React Router
- **Backend:** Node.js + Express + MongoDB (Mongoose)
- **Login:** JWT + bcrypt (one admin account)
- **Uploads:** profile photo and project images (JPG/PNG/WEBP, max 2MB)

```
client/   -> React website + dashboard
server/   -> Express API + MongoDB
tests/    -> API test script
```

---

## Chalane ka tareeqa (Local par)

**Zaroorat:** Node.js 18+ aur MongoDB (local ya free MongoDB Atlas).

### 1) Backend (server)

```bash
cd server
npm install
```

`server/.env.example` ko copy kar ke naam `.env` rakhein, phir is mein values bharein:

| Key | Kya hai |
|---|---|
| `MONGO_URI` | MongoDB ka link. Local: `mongodb://127.0.0.1:27017/portfolio` ya Atlas ka link |
| `JWT_SECRET` | Koi bhi lamba random text (32+ characters) |
| `ADMIN_EMAIL` | Dashboard login email |
| `ADMIN_PASSWORD` | Dashboard login password |
| `PORT` | `5000` |
| `CLIENT_URL` | Frontend ka address, local par `http://localhost:5173` |

Phir server chalayein:

```bash
npm run dev
```

Pehli dafa chalne par admin account `.env` wale email/password se khud ban jata hai, aur sample content (skills, projects, experience) bhi aa jata hai.

### 2) Frontend (client), naye terminal mein

```bash
cd client
npm install
npm run dev
```

Browser mein kholein: **http://localhost:5173**

### 3) Dashboard

- Kholein: **http://localhost:5173/admin**
- Login: wahi email/password jo `server/.env` mein `ADMIN_EMAIL` / `ADMIN_PASSWORD` rakha.
- Login ke baad **Settings** mein ja kar password zaroor badal lein.

> Note: `ADMIN_PASSWORD` sirf pehli dafa admin banane ke liye use hota hai. Baad mein password Settings se badlein. `.env` badalne se purana password nahi badlega.

---

## Dashboard mein kya kya hai

| Page | Kaam |
|---|---|
| Overview | Projects, skills, messages ki ginti + latest messages |
| Profile | Naam, role, roles list, intro, about, photo, CV link, email, phone, GitHub/LinkedIn, stats, SEO |
| Skills | Add / edit / delete (Frontend, Backend, Database, Tools) |
| Projects | Image, title, description, tags, live link, code link, featured, order |
| Experience | Timeline ke jobs / education add / edit / delete |
| Certifications | Certificates add / edit / delete (title, kis ne diya, date, link) |
| Messages | Contact form ke messages: read/unread, reply, delete |
| Settings | Theme accent color, admin password change |

Har change website par foran nazar aata hai (page refresh par).

---

## Design & animations

- Design: dark near-black (#0d0d0d) + soft rose pink accent (#E8A0B4, flat, no neon/glow), Anton condensed caps headings, Inter text
- Hero: text left, gol (round) photo right, patli border ke saath
- Projects lambi rows mein (image left, details right), skills saaf rows mein
- Page load aur scroll par sections halka sa fade + slide up (sirf ek dafa), stats count-up
- Cards hover par thoda sa upar uthte hain
- Jo log "reduce motion" setting use karte hain, un ke liye animations khud band ho jati hain

---

## Project ki tasveerein
`client/src/assets/projects/` mein Iqra ki live websites ke asli screenshots hain (Teqtronics, Daraz Clone, Roamify, Canva Pro, Nestora, Amazon Shop ka home page). Dashboard → Projects se nayi tasveer upload karo to wohi dikhegi. Wondrazone private client project hai, is liye uska screenshot nahi, sirf ek saaf title card dikhta hai.

> **GitHub note:** Is repo ki copy mein 7 `.webp` tasveerein (`client/src/assets/portrait-sample.webp` + `client/src/assets/projects/` ki 6 screenshots) shaamil nahi hain, kyunke upload sirf text files ka hua tha. Clone karne ke baad ye tasveerein GitHub website se inhi paths par upload kar dein, warna photo/screenshots missing hongi.

## Production build (ek hi server se)

```bash
cd client && npm run build
cd ../server && npm start
```

Agar `client/dist` mojood ho to Express server website bhi khud serve karta hai: sab kuch **http://localhost:5000** par.

---

## Deploy (free)

1. **Database: MongoDB Atlas.** Free cluster banayein, user banayein, "Network Access" mein `0.0.0.0/0` allow karein, connection string copy karein.
2. **Backend: Render.** New Web Service, root directory `server`, build `npm install`, start `npm start`. Environment variables mein `.env` wali sab values daalein (`CLIENT_URL` = Vercel wala link).
3. **Frontend: Vercel.** Root directory `client`, framework Vite. Environment variable `VITE_API_URL` = Render ka link (jaise `https://your-api.onrender.com`). Refresh par 404 na aaye, is ke liye `client/vercel.json` pehle se mojood hai.

> Render ka free plan uploaded images hamesha nahi rakhta (restart par mit sakti hain). Hamesha ke liye images chahiye hon to Render par "Disk" lagayein ya photo ka link (jaise Cloudinary/Imgur) Profile/Project mein paste karein.

---

## Test

Server chal raha ho to:

```bash
node tests/api-test.mjs
```

Ye login, profile, skills, projects, experience, messages, upload aur password change check karta hai (41 checks).
Test ke liye `.env` wala email/password `ADMIN_EMAIL` aur `ADMIN_PASSWORD` environment variables se deta hai (default `admin@example.com` / `ChangeMe123!`).

## Security

- Saare admin routes JWT token maangte hain
- Password bcrypt se hash hota hai
- Login aur contact form par rate limit hai
- Upload sirf asli JPG/PNG/WEBP (file ke andar ke bytes check hote hain), max 2MB
- Har input validate hota hai, `javascript:` jaise links reject hote hain
