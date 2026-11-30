# AP Today News 24 — Full Project

## Features
- Public homepage (`/`) shows published news to all visitors.
- Admin login is at `/admin`.
- Successful admin login opens the news dashboard.
- News creation/editing routes require an authenticated admin session.
- Public article URLs use compact MongoDB IDs: `/news/n-<id>`.
- Existing title/slug article URLs continue to work.

## Local setup
1. Keep your existing `.env.local` in this project root. Do not upload it to GitHub.
2. Install dependencies: `npm install`
3. Start local development: `npm run dev`
4. Open `http://localhost:3000` for the public homepage.
5. Open `http://localhost:3000/admin` for the admin login.

## Important
- `.env.local`, database credentials, Cloudinary secrets, and authentication secrets are intentionally not included in this ZIP.
- Do not commit secrets to GitHub.
- This archive excludes `node_modules`, `.next`, and `.git`; `npm install` recreates dependencies.
