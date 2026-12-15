# Reverence Anietie Etuk — DirectorOfWealth

A deployment-ready full-stack developer portfolio for **Reverence Anietie Etuk** (`DirectorOfWealth`), built with **React, JavaScript, Tailwind CSS, and Vite**.

The site is a single-page experience with an editorial hero, a featured-work slideshow, and hash section navigation (`#home`, `#about`, `#stack`, `#experience`, `#projects`, `#contact`). It also includes dark/light themes, a `⌘K` quick-jump palette, live WAT clock, resume placeholder, and a contact form that falls back to email.

## Run locally

```bash
npm install
npm run dev
```

Production checks:

```bash
npm run lint
npm run build
npm run preview
```

## Deploy

The project is ready for both Netlify and Vercel.

- **Netlify:** `netlify.toml` sets the build command and publish directory, and `public/_redirects` handles SPA refreshes.
- **Vercel:** `vercel.json` rewrites every path to `index.html`.
- **Other hosts:** publish the `dist` folder and add an equivalent fallback to `index.html`.

Set `VITE_SITE_URL` to your production URL before building so the canonical, Open Graph, Twitter, and JSON-LD URLs match the domain you deploy to. If you do not set it, the build falls back to `https://directorofwealth.vercel.app`.

## Where to edit content

| What | File |
| --- | --- |
| Name, role, location, email, resume URL, contact endpoint | `src/data/site.js` (`SITE`) |
| Portrait photo | Replace `public/images/portrait.jpg` (4:5 crop recommended) |
| Portrait source photo | `src/assets/portrait-source.png` (not shipped to `dist`) |
| Brand logo (navbar, favicon, app icons) | `public/images/logo.svg`, `public/favicon.svg`, `public/icons/` |
| Optional compact mark | `public/images/icon.svg` |
| Resume / CV | Replace `public/resume-placeholder.pdf`, or set `VITE_RESUME_URL` in `.env` |
| Project names, summaries, live URLs, repos, tags | `src/data/site.js` (`PROJECTS`) |
| Project screenshots | Replace files in `public/images/project_screenshots/` |
| Navigation (Home, Background → About/Stack/Experience, Projects, Contact) | `src/data/site.js` (`NAV`, `BACKGROUND_LINKS`) |
| Tech stack groups | `src/data/site.js` (`STACK_GROUPS`) |
| About bio, Now, focus | `src/data/site.js` (`NOW`, `FOCUS`) |
| Experience timeline | `src/data/site.js` (`EXPERIENCE`) |
| Education entry | `src/data/site.js` (`EDUCATION`) |
| Social links | `src/data/site.js` (`SOCIALS`) |
| Metadata, OpenGraph, favicon, JSON-LD | `index.html`, `public/favicon.svg`, `public/images/og.jpg`, `VITE_SITE_URL` |
| Theme behavior | `src/hooks/useTheme.js` and the no-flash script in `index.html` |

### Project content

The project cards use the live products, their real screenshots, and tags checked against each repository:

1. **Beacon** — community safety platform · `https://beacon-watch.netlify.app/` · [repo](https://github.com/DirectorofWealth/Beacon.git)
2. **Nspire** — quote machine on React and DummyJSON · `https://nspire-zeta.vercel.app/` · [repo](https://github.com/DirectorofWealth/Nspire.git)
3. **Haze** — weather dashboard on Open-Meteo · `https://hazze.vercel.app/` · [repo](https://github.com/DirectorofWealth/Haze.git)

## Configuration

Copy `.env.example` to `.env` when you need overrides:

```bash
cp .env.example .env
```

- `VITE_SITE_URL` — canonical deployment URL (no trailing slash) injected into the canonical, Open Graph, Twitter, and JSON-LD tags at build time.
- `VITE_RESUME_URL` — path or hosted URL for the CV. Defaults to `/resume-placeholder.pdf`.
- `VITE_CONTACT_ENDPOINT` — optional JSON form endpoint (Formspree, serverless function, etc.). If blank, the form opens a prefilled `mailto:` message.
- `VITE_LOGO_SRC` — optional logo path. Defaults to `/images/logo.svg`.

## Theme and accessibility

- Dark is the default theme on every visit, regardless of OS color preference. A saved choice in `localStorage` overrides it.
- The toggle persists the choice under `dow-theme` in `localStorage` and applies it before paint to avoid a theme flash.
- Navigation includes a skip link, visible focus states, reduced-motion handling, and a keyboard-accessible command palette (`⌘K` / `Ctrl+K`, or `/` outside form fields).
- The featured-work slideshow does not pause on hover or focus; it pauses through its play/pause control or while off-screen, has prev/next controls, and starts paused when the visitor prefers reduced motion. Screenshot letterboxing uses a theme-aware gradient stage instead of a blurred copy.
- The palette follows the combobox/listbox pattern, traps Tab inside the dialog, and restores focus to the trigger on close.
- Copy actions announce their result through a polite live region, and form status messages are announced as well.

## Project structure

```
public/
  favicon.svg        favicon (built from logo.svg)
  icons/             180/192/512 app icons
  images/
    logo.svg          full brand artwork (navbar + footer)
    icon.svg          optional compact mark
    portrait.jpg, og.jpg
    project_screenshots/
  resume-placeholder.pdf
  _redirects         Netlify SPA fallback
src/
  assets/            portrait-source.png (source only, not shipped)
  components/        page sections and UI components
  data/site.js       all editable portfolio content
  hooks/             theme, reveal, active-section hooks
  lib/               clipboard and scroll helpers
  index.css          Tailwind theme tokens and custom styles
  App.jsx            page composition
netlify.toml
vercel.json
```
