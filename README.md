# AP Today News 24 — corrected media build

## Install and run
1. Install Node.js 20.9+ (Node 22 LTS recommended).
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and fill in your own private credentials.
4. Run `npm run dev`.
5. Run `npm run build` before deployment.

## Environment variables
Set `MONGODB_URI`, `AUTH_SECRET` (at least 32 characters), `ADMIN_USERNAME`, `ADMIN_PASSWORD`, and the Cloudinary values in `.env.local` or your hosting provider's private environment settings. Never publish `.env.local` or commit credentials.

## Media URL support
- YouTube watch URLs, youtu.be, Shorts, Live and embed URLs go in the admin **Video URL** field.
- Direct MP4/WebM/MOV or Cloudinary video URLs are supported in the same field.
- Put a separate public image URL in **Cover photo** for the article thumbnail when available.
- Autoplay is muted by browser policy; users can turn on sound using video controls. Browsers do not guarantee autoplay with sound.

This ZIP intentionally excludes `node_modules`, `.next`, `.git`, and private environment files. Run `npm install` after extracting it.


## Hostinger live-video checklist
- Deploy this as a Next.js/Node.js application; a normal static `public_html` upload does not run Next.js server routes or MongoDB-backed pages by itself.
- Configure `MONGODB_URI`, `AUTH_SECRET`, `ADMIN_USERNAME`, `ADMIN_PASSWORD`, and Cloudinary environment variables in Hostinger's app settings, then rebuild/restart.
- Store public HTTPS URLs in the news record. Do not use localhost URLs.
- YouTube URLs are embedded in an iframe; direct MP4/Cloudinary URLs use the native video player. HLS `.m3u8` URLs are not treated as direct files in this build.
- Browsers generally block autoplay with sound. Videos start muted where autoplay is requested; users can enable audio with the player controls.
- If an existing published news record has a URL in `coverImage` instead of `videoUrl`, this build also attempts to recognize it as video.
