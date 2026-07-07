# Farhan Fitness Zone — Full Stack Gym Website

A production-ready full-stack conversion of the original static gym website.
UI, animations, colors, and layout are preserved exactly — only the architecture
was upgraded to a scalable React + Node + Supabase stack.

---

## 1. Folder Tree

```
farhan-fitness-zone/
├── client/                         # React 19 + Vite frontend
│   ├── public/assets/               # images/videos (copy your originals here)
│   ├── src/
│   │   ├── components/              # Navbar, Hero, About, Stats, Gallery, Videos,
│   │   │                             # Plans, Team, BMI, Reviews,
│   │   │                             # ReviewForm, ReviewCard, Instagram, Contact,
│   │   │                             # Developer, Footer, ProtectedRoute
│   │   ├── pages/                   # Home, AdminLogin, Dashboard
│   │   ├── hooks/                   # useAuth, useCounter, useReveal
│   │   ├── services/                # api.js, reviewService.js, adminService.js
│   │   ├── utils/                   # bmiCalculator.js, gymStatus.js
│   │   ├── styles/style.css         # original CSS, unchanged, plus new component styles
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── .env.example
├── server/                          # Node.js + Express backend
│   ├── config/                      # supabase.js, multer.js
│   ├── controllers/                 # reviewController.js, adminController.js
│   ├── middleware/                  # authMiddleware.js, errorHandler.js
│   ├── routes/                      # reviewRoutes.js, adminRoutes.js
│   ├── utils/                       # validators.js, uploadToStorage.js
│   ├── app.js
│   ├── package.json
│   └── .env.example
├── supabase_schema.sql              # DB schema + storage buckets + RLS policies
└── README.md
```

---

## 2. SQL Schema

See `supabase_schema.sql` in the project root. Run it in the Supabase SQL Editor.
It creates:
- `admins` table (username, bcrypt password_hash)
- `reviews` table (name, rating, review, image_url, video_url, created_at)
- Row Level Security (public read-only on reviews; writes only via backend service role)
- Storage buckets: `gallery`, `videos`, `review-images`, `review-videos`

To create your admin account, generate a bcrypt hash:
```bash
node -e "console.log(require('bcryptjs').hashSync('YourPassword123', 10))"
```
Then insert it:
```sql
insert into admins (username, password_hash) values ('admin', '<paste-hash-here>');
```

---

## 3. Environment Variables

**server/.env**
```
PORT=5000
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=1d
CLIENT_URL=http://localhost:5173
```

**client/.env**
```
VITE_API_URL=http://localhost:5000/api
```

⚠️ Never expose `SUPABASE_SERVICE_ROLE_KEY` in the frontend — it's server-only.

---

## 4. Installation Commands

```bash
# 1. Clone/extract the project
cd farhan-fitness-zone

# 2. Backend
cd server
npm install
cp .env.example .env   # fill in your real values
npm run dev             # starts on http://localhost:5000

# 3. Frontend (in a new terminal)
cd ../client
npm install
cp .env.example .env
npm run dev             # starts on http://localhost:5173

# 4. Copy your original images/videos into:
# client/public/assets/images/
# client/public/assets/videos/
```

---

## 5. API Reference

| Method | Endpoint              | Auth        | Description                     |
|--------|-----------------------|-------------|----------------------------------|
| GET    | /api/reviews           | Public      | Get all reviews, newest first    |
| POST   | /api/reviews           | Public      | Submit review (+ optional image/video) |
| DELETE | /api/reviews/:id       | Admin (JWT) | Delete a review                  |
| POST   | /api/admin/login       | Public      | Admin login, returns JWT         |
| POST   | /api/admin/gallery     | Admin (JWT) | Upload gallery image             |
| POST   | /api/admin/videos      | Admin (JWT) | Upload workout video              |

Admin routes are accessed at: `/admin/login` → `/admin/dashboard` in the React app.

---

## 6. Deployment Guide

### Backend → Render
1. Push `server/` to a GitHub repo (or the whole monorepo).
2. Create a new **Web Service** on Render, point to the `server` directory.
3. Build command: `npm install`  |  Start command: `npm start`
4. Add environment variables from `server/.env.example` in the Render dashboard.

### Frontend → Vercel
1. Import the repo into Vercel, set root directory to `client`.
2. Framework preset: Vite.
3. Add `VITE_API_URL` env var pointing to your deployed Render backend
   (e.g. `https://farhan-fitness-api.onrender.com/api`).
4. Deploy.

### Database & Storage → Supabase
1. Create a Supabase project.
2. Run `supabase_schema.sql` in the SQL editor.
3. Confirm the 4 storage buckets exist and are public (for read access to images/videos).
4. Copy your Project URL and `service_role` key into the backend `.env`.

---

## 7. Final Checklist

- [ ] Supabase project created, schema run, buckets confirmed public
- [ ] Admin account inserted with bcrypt-hashed password
- [ ] `server/.env` filled in and backend running/deployed
- [ ] `client/.env` filled in and pointed at deployed backend URL
- [ ] Original images/videos copied into `client/public/assets/`
- [ ] Test: submit a review with image on the live site
- [ ] Test: admin login → dashboard → delete review, upload gallery image
- [ ] Test: BMI calculator, carousel, counters, scroll reveal all work
- [ ] CORS `CLIENT_URL` on backend matches deployed frontend domain
- [ ] Rotate/keep `SUPABASE_SERVICE_ROLE_KEY` and `JWT_SECRET` private (never commit `.env`)

---

## Notes on Design Fidelity

Every visual element — glassmorphism cards, gradient buttons, hover 3D tilts, the
scroll-reveal effect, animated counters, testimonial carousel, and BMI diet-plan
logic — was ported 1:1 into React hooks/components with no styling changes.
`style.css` is your original stylesheet with only URL path fixes (`assets/...` →
`/assets/...` for Vite's public folder convention) plus additive styles for the
new review form, review cards, and admin dashboard, written in the same visual
language (glass panels, blur, soft shadows) as the rest of the site.
