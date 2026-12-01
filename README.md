# Gaurai Classes — Full-stack Tuition Website

Modern responsive tuition-class website starter with pages, theme toggle, English/Marathi/Hindi text translation for selected page content, Font Awesome, social links, admission/contact enquiry form, Express API, and an admin dashboard.

## Pages included
- `index.html` — Home / overview
- `about.html` — About, mission, vision, values
- `courses.html` — Course / class cards (edit grades and subjects)
- `results.html` — Results and achievements placeholder
- `admission.html` — Admission enquiry form
- `contact.html` — Contact details and enquiry form
- `admin.html` — Password-protected enquiry dashboard (status update/delete)

## Requirements
Install Node.js LTS from https://nodejs.org/ (npm comes with Node). Then install VS Code if you don't already have it.

## Run locally (Windows)
1. Extract the ZIP to a folder, for example `C:\projects\gaurai-classes`.
2. Open VS Code → **File → Open Folder** → select `gaurai-classes`.
3. Open VS Code Terminal (**Terminal → New Terminal**).
4. Run:
   ```bash
   npm install
   ```
5. Copy `.env.example` as `.env` in this project folder, then edit it and set a strong `ADMIN_PASSWORD` and long `SESSION_SECRET`. The project includes dotenv and loads `.env` automatically.
6. Start the server:
   ```bash
   npm start
   ```
7. Open **http://localhost:3000** in Chrome.
8. Admission form submits to the backend. Open **http://localhost:3000/admin.html** and use the same password you set in PowerShell to see enquiries. Admin can update status or delete rows.
9. Stop server: press `Ctrl + C` in terminal.

## Customise before launch
- Replace placeholder class/grade names and subjects on `courses.html`.
- Add actual phone, WhatsApp, email, address and class hours on `contact.html`.
- Update social profile URLs in `public/js/app.js` (footer) and `contact.html`.
- Add verified achievements and photos on `results.html`; obtain guardian consent before publishing student names/photos.
- Update brand colors in `public/css/style.css`.
- Change the administrator password. Do not commit `.env` or real passwords.
- Font Awesome and Google Fonts use CDN links, so internet is required for those assets.

## Deploy free (starter route: Render)
Free plan policies can change and free web services may sleep when idle. This starter uses a JSON file as storage, which is fine for learning/local testing but **may lose enquiry data on hosting that has an ephemeral filesystem or redeploys**. Do not use this storage setup for important admissions without adding a managed database (for example a free-tier database provider) and backups.

1. Create a GitHub account at https://github.com/ if needed.
2. Create a repository named `gaurai-classes` (Public is okay; private may depend on account plan).
3. In VS Code, initialise Git (Source Control panel → Initialize Repository), stage all files except `.env`, commit with message `Initial Gaurai Classes website`, then Publish/Push to GitHub. Alternatively use terminal:
   ```bash
   git init
   git add .
   git commit -m "Initial Gaurai Classes website"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/gaurai-classes.git
   git push -u origin main
   ```
4. Sign in to https://render.com/ and connect GitHub.
5. Choose **New → Web Service**, select your repository.
6. Configure: **Runtime Node**, **Build Command** `npm install`, **Start Command** `npm start`.
7. Add environment variables in Render service settings: `ADMIN_PASSWORD` (long password), `SESSION_SECRET` (long random value). Set `NODE_ENV=production` if desired.
8. Deploy. Render will give you a `https://...onrender.com` URL. Open it and test all pages and submit a test enquiry.
9. Check the admin page at `/admin.html`. Delete test enquiries after checking.
10. Before real use, migrate enquiry storage from local JSON file to a managed database with backups. Hosting provider free services, quotas, sleep rules and data retention can change; verify current terms before deployment.

## API routes
- `POST /api/enquiries` — public enquiry submit
- `POST /api/admin/login` — admin password login
- `GET /api/admin/enquiries` — authenticated list
- `PATCH /api/admin/enquiries/:id` — update status (New/Contacted/Closed)
- `DELETE /api/admin/enquiries/:id` — delete enquiry
- `GET /api/health` — service health

## Important production note
This is an educational starter, not a hardened production system. Admin token handling is intentionally simple; improve it with secure sessions, rate limits, HTTPS-only cookies, CSRF protections, validation, database persistence and backups before storing real student information. Keep student data private and follow applicable privacy requirements.
