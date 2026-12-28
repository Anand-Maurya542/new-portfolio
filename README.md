# Anand Kumar Maurya — Portfolio

A personal portfolio website built with **React (Vite)** and **Tailwind CSS**, featuring a neobrutalist editorial grid design, direct email contact (with one-click copy), resume download, skills, projects, education timeline, and hobbies.

```
portfolio-app/
├── client/       React + Vite + Tailwind CSS frontend
└── package.json  Convenience scripts to install, run, and build
```

## 1. Add your assets

Drop your real files into `client/public/assets/`:

- `client/public/assets/photoAnand.jpg` — profile photo (displayed in grayscale in the Hero and About sections; a clean monochrome placeholder is shown in the Hero until this file is added)
- `client/public/assets/Resume-Anand.pdf` — resume PDF linked by the **Download Resume** buttons

See `client/public/assets/PLACE_ASSETS_HERE.txt`. To use different filenames, update `profile.photo` or `profile.resumePath` in `client/src/data/portfolioData.js`.

## 2. Install dependencies

From the project root:

```bash
npm run install:all
```

Or inside `client/`:

```bash
cd client && npm install
```

## 3. Run in development

From the project root:

```bash
npm run dev
```

- Local URL: http://localhost:5173

## 4. Build & preview production

```bash
npm run build    # outputs static bundle to client/dist
npm run preview  # previews the production build locally
```

## 5. Customize content

All profile details, coding profiles, skills (`Core`, `Stack`, `AI`), projects, education, hobbies, and contact links live in:

- `client/src/data/portfolioData.js`

## 6. Deployment

Because the site is purely static (contact uses `mailto:` links and a copy-email button with no backend required), you can deploy `client/dist` directly to **Vercel**, **Netlify**, **Cloudflare Pages**, or **GitHub Pages**.
