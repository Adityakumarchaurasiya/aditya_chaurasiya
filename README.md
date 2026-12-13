# Aditya Kumar — Personal Developer & Founder Portfolio

100% frontend **React.js + Vite + Tailwind CSS** portfolio (no backend required) with **Cabin + Instrument Serif** typography and a **Kesri (`#EA580C`)** accent palette for **Aditya Kumar Chaurasiya** (Full-Stack Web Developer, AI Agent Developer, and Founder of Ranto AI).

## 1. Local Setup
```powershell
npm install
copy .env.example .env
npm run dev
```

## 2. Direct-to-Gmail Contact Form (Zero Backend)
The Contact page (`src/services/contactService.js`) works with **zero backend server**:
- **Default (FormSubmit AJAX)**: Sends submissions straight to `VITE_CONTACT_EMAIL` (`src/data/profile.js`). Submit one test message after setting your verified Gmail and click the one-time activation link sent to your inbox.
- **Optional (Web3Forms)**: Set `VITE_WEB3FORMS_ACCESS_KEY` in `.env` (and Vercel) if you prefer Web3Forms.
- **Note**: Verify `VITE_CONTACT_EMAIL` in `.env` (`adityakumar583ak@gmail.com` vs `@agmail.com`).

## 3. Production Build & SEO Prerendering
```powershell
npm run build
```
`scripts/prerender-meta.mjs` automatically generates static `dist/<route>/index.html` metadata for every route and updates `dist/sitemap.xml` and `dist/robots.txt` when `VITE_SITE_URL` is configured.

## 4. Deployment
Push to GitHub and deploy directly to **Vercel** (`vercel.json` handles SPA routing).
