# Banka Venkateswarlu — Portfolio

A cinematic React portfolio for Banka Venkateswarlu, built with Vite, React, React Three Fiber, Drei, GSAP, Framer Motion, Lenis and Tailwind CSS. The interface remains readable and navigable without WebGL, and honors reduced-motion preferences.

## Local development

Requires Node.js 20+ and npm.

```sh
npm install
npm run dev
```

Create a production build with `npm run build` and inspect it locally with `npm run preview`.

## GitHub Pages deployment

The repository is configured for the project site at `https://venkyvtu.github.io/My-Portfolio/` with Vite's base path set to `/My-Portfolio/`. Push to `main` or run **Deploy portfolio to GitHub Pages** manually from the Actions tab. The workflow installs dependencies, builds the Vite site, uploads `dist`, then deploys it with the Pages API.

In repository **Settings → Pages**, set the publishing source to **GitHub Actions**. Ensure Actions are enabled and the workflow's Pages permissions remain enabled. No manual `dist` upload is needed.

## Content and assets

- `src/data/portfolio.js` — profile links, education, experience, skills, projects and certifications.
- `src/components/` — navigation and intro components.
- `src/scenes/HeroScene.jsx` — interactive React Three Fiber hero scene.
- `src/styles/global.css` — responsive visual system, motion, and reduced-motion treatment.
- `public/photo1.jpg` and `public/resume.pdf` — deployed photo and résumé (the original root copies are retained).
- `public/login.html` — preserved standalone login page.
- `login.html`, `Style.css`, and `Script.js` — original source files retained for reference; the React app is served from `index.html`.

Project repository links are only shown where the existing portfolio documented them. Contact actions are direct email, phone, GitHub and LinkedIn links; no nonfunctional contact form is presented.
