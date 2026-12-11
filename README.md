# Banka Venkateswarlu — Portfolio

A responsive, static portfolio for Banka Venkateswarlu. It uses semantic HTML, CSS, and vanilla JavaScript, with optional Three.js, GSAP/ScrollTrigger, and Lenis enhancements loaded from CDNs. There is no framework, backend, package installation, or build step.

## Files

- `index.html` — portfolio content, project details, and navigation.
- `Style.css` — visual system, responsive layouts, and CSS-only fallbacks.
- `Script.js` — navigation, project filters/details, reveals, and optional 3D/motion setup.
- `photo1.jpg` — profile photograph used in the About section.
- `resume.pdf` — downloadable resume.
- `login.html` — existing standalone login page.

Keep `photo1.jpg` and `resume.pdf` in the repository root unless you update their relative paths in `index.html`.

## Preview

Open `index.html` directly in a modern browser. The site can also be previewed from any static file server; no special development server is required. Three.js, GSAP, ScrollTrigger, Lenis, Google Fonts, and icon fonts are optional CDN enhancements. If a visual library or WebGL is unavailable, the content, navigation, project details, and CSS hero illustration remain usable.

## GitHub Pages

The repository includes workflows in `.github/workflows/`. The static workflow publishes the repository contents directly; the site does not require a Jekyll build, Node.js, or a generated output directory. All local assets use relative paths, so the portfolio works from either a root or project Pages URL.

## Portfolio content

The site retains the existing profile, education, TCS experience, skills, project descriptions and GitHub links, contact information, photo, and resume. It includes an optional once-per-tab cinematic intro, responsive navigation, project category filters and detail dialogs, and reduced-motion support. Contact actions use direct email, phone, LinkedIn, and GitHub links; there is no simulated message form.
