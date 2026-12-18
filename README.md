# EAO Portfolio (React + Vite)

## Run
```bash
npm install
npm run dev
```

## Add your media
Copy these folders from your old site into `public/` (same file names):
- `Images/`  (Passport.jpg, Jumia-Clone-*.JPG, vendorpage-login.JPG, jumi-footer.JPG)
- `Multimedia/Videos/`  (the Student Registry .mp4)

## Routes
- `/` Home
- `/projects/portfolio`, `/projects/landing-clone`, `/projects/js-mini`
- `/calculator`, `/student-registry`

## Hosting
This is a single-page app, so your host must rewrite all paths to `index.html`
(Netlify: add `public/_redirects` containing `/* /index.html 200`; Vercel: add a rewrite in `vercel.json`).
