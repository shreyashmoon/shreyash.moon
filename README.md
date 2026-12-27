# Shreyash Moon — Portfolio

A dual-profile personal portfolio for **Shreyash Moon**: one switchable site with a
**Front-End Developer** profile and a **Graphic Designer** profile, connected by a
2.5-second line/bar sweep scene-cut transition.

- **Developer profile** — electric blue + dark turquoise on semi-dark, a continuously
  moving mouse-reactive wavy-line canvas background, leadership experience, education,
  grouped skills, and typographic flip project cards (Try it / Flip card → tech stack / GitHub).
- **Designer profile** — single yellow accent over a looping video background, no navbar,
  an auto-sliding selected-work card (3s, arrows, category labels, Google Drive "See more"),
  and a pinned scroll sequence where the Canva / Figma / Photoshop tool cards stack like a deck.

## Tech stack

- [Next.js](https://nextjs.org) (App Router) + [React](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/) for transitions and scroll reveals
- Custom Canvas 2D for the wavy-line background

No backend or database — it's a fully static site.

## Run locally

Requires Node.js 18.18+ (Node 20+ recommended).

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production build:

```bash
npm run build
npm run start
```

## Project structure

```
app/            Routes, root layout (fonts + SEO metadata), global styles
components/     Navbar, profile toggle, transition overlay, wave canvas,
                developer/designer profiles, flip cards, work slider, tools deck
data/           All portfolio content (projects, skills, leadership, design work)
public/         Portrait, design work images, designer background video, resume PDF
```

## Editing content

Almost everything lives in **`data/portfolio.ts`** — projects, live/GitHub links,
skills, leadership entries, design work and tool levels. Edit there; components
render from that data. Assets live in `public/`:

- `public/images/portrait.png` — transparent portrait
- `public/images/work/` — design work shown in the slider
- `public/videos/designer-bg.mp4` — looping designer background
- `public/Shreyash_Resume.pdf` — resume served by the download button

## Upload to GitHub

1. Create a new empty repository on GitHub (e.g. `shreyash-moon-portfolio`) — don't
   initialise it with a README.
2. In this project folder:

```bash
git init
git add .
git commit -m "Initial commit: dual-profile portfolio"
git branch -M main
git remote add origin https://github.com/shreyashmoon/shreyash-moon-portfolio.git
git push -u origin main
```

`node_modules` and `.next` are already covered by `.gitignore`, so they won't be uploaded.

## Deploy on Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and import the GitHub repository.
2. Framework preset: **Next.js** (auto-detected). Root directory: `./`.
3. Click **Deploy** — no environment variables are needed.

Every later `git push` to `main` redeploys automatically.

## Contact

- Email: shreyashmoon17@gmail.com
- LinkedIn: https://www.linkedin.com/in/shreyash-moon-14b3ab2b4/
- GitHub: https://github.com/shreyashmoon
