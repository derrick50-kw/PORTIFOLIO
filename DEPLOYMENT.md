# Free Full-Stack Deployment Guide (Vercel + Render + MongoDB Atlas)

This project is ready to deploy on free tiers.

## 1) Database (MongoDB Atlas - Free)

1. Create a free Atlas account and M0 cluster.
2. Create a database user (username/password).
3. In **Network Access**, allow your server access (`0.0.0.0/0` for setup).
4. Copy your connection string and replace database name with `portfolio`.

Example:
`mongodb+srv://USER:PASSWORD@cluster.mongodb.net/portfolio?retryWrites=true&w=majority`

---

## 2) Backend API (Render - Free Web Service)

1. Push this repo to GitHub.
2. On Render: **New +** → **Web Service**.
3. Connect your GitHub repo.
4. Configure:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Add environment variables from `backend/.env.example`:
   - `PORT=5000`
   - `MONGODB_URI=<your-atlas-uri>`
   - `JWT_SECRET=<strong-random-secret>`
   - `NODE_ENV=production`
   - `CORS_ORIGINS=<your-vercel-url>`
6. Deploy and copy URL, e.g. `https://your-backend.onrender.com`
7. Verify health:
   - `https://your-backend.onrender.com/api/health`

---

## 3) Frontend (Vercel - Free)

1. On Vercel: **Add New Project**.
2. Import the same GitHub repo.
3. Configure:
   - **Framework**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Add environment variable from `frontend/.env.example`:
   - `VITE_API_URL=https://your-backend.onrender.com/api`
5. Deploy.

---

## 4) Update CORS After Frontend Deploy

Set Render backend env var `CORS_ORIGINS` to your exact Vercel domain(s), e.g.:

`CORS_ORIGINS=https://your-frontend.vercel.app`

If you use custom domain + preview domain, comma-separate both:

`CORS_ORIGINS=https://yourdomain.com,https://your-frontend.vercel.app`

---

## 5) Verification Checklist

- Frontend loads without API errors
- Contact form creates message
- Newsletter subscription works
- Admin login works
- Project CRUD works
- Blog CRUD works
- Messages mark-read/delete works

---

## Notes on Free Tiers

- Render free instances sleep when idle (first request can be slow).
- Atlas free has storage/connection limits.
- Vercel free has bandwidth/build limits suitable for portfolio use.
