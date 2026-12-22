# Kanchan Bembalge — Portfolio

A single-page, animated developer portfolio built with React, TypeScript and Vite.

**Stack:** React 19, TypeScript, Vite, Tailwind CSS 4, Framer Motion, GSAP + ScrollTrigger, Lenis, Three.js with React Three Fiber, Lucide React (brand logos from react-icons).

## Getting started

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev        # local development
npm run build      # production build → dist/index.html
npm run preview    # serve the production build
npx tsc --noEmit   # type check
```

The build is **one self-contained `dist/index.html`**: scripts, styles, fonts and images are all inlined.

## Before you publish

- [ ] Add your GitHub and LinkedIn profile URLs.
- [ ] Connect the contact form (endpoint, Web3Forms key or email).
- [ ] Add your resume PDF.
- [ ] Check the project links. When last checked, the four GitHub repositories were private (visitors get a 404) and the PlayNear Google Play listing also returned 404.
- [ ] Confirm the Ishan Villa stack label. It says Next.js, but the live site's build output looks like a Vite bundle.
- [ ] Add screenshots for projects that currently show concept artwork (only use ones you are allowed to publish).

Until a link or file is supplied, the matching button stays visible and explains that it isn't available yet. No placeholder URLs or addresses are shipped.

## Configuration

Edit `src/config/site.ts`, or copy `.env.example` to `.env.local` (also works as environment variables on your host). Rebuild after any change.

| Variable | What it does |
| --- | --- |
| `VITE_GITHUB_URL` | GitHub profile link (hero, contact, footer, mobile menu) |
| `VITE_LINKEDIN_URL` | LinkedIn profile link |
| `VITE_FORM_ENDPOINT` | Form service URL that accepts a JSON `POST`, e.g. a Formspree form |
| `VITE_WEB3FORMS_KEY` | [Web3Forms](https://web3forms.com) access key (used if no endpoint is set) |
| `VITE_CONTACT_EMAIL` | Shown in the contact section; used as a `mailto:` fallback for the form |
| `VITE_RESUME_URL` | Only if the resume is hosted elsewhere |

Everything here ends up in the public bundle, so don't put secrets in it.

### Contact form

The form validates input, has a hidden spam trap and uses the first option that is configured:

1. `VITE_FORM_ENDPOINT`: sends `{ name, email, subject, message }` as JSON.
2. `VITE_WEB3FORMS_KEY`: sends through Web3Forms.
3. `VITE_CONTACT_EMAIL`: opens the visitor's email app with the message filled in.
4. Nothing set: tells the visitor the message was **not** sent and offers to copy it.

### Resume

Put a PDF in `src/assets/resume/` (any file name) and rebuild. "Download Resume" picks it up and saves it as `Kanchan-Bembalge-Resume.pdf`.

### Project screenshots

Add an image named after the project to `src/assets/projects/`; it replaces the concept artwork automatically.

`playnear` · `shrisiddhi-erp` · `uttam-industries` · `aqua-j1` · `jawalkar-foundation` · `ishan-villa` · `vfm-admin`

For example `src/assets/projects/playnear.webp`. Keep images around 1200px wide; they are inlined into the page.

## Editing content

| File | Content |
| --- | --- |
| `src/data/profile.ts` | Hero and About text, interests, education |
| `src/data/experience.ts` | Role, joining date, timeline |
| `src/data/projects.ts` | Projects, links, stacks |
| `src/data/skills.ts` | Technology groups and logos |
| `index.html` | Page title, social meta tags, structured data |

The "months at Sprintofy" figure is calculated from the joining date, and the other statistics are counted from the data files.

## Structure

```
src/
  components/
    layout/    preloader, navbar, cursor, particles, progress bar, footer
    sections/  hero, about, skills, experience, projects, education, contact
    projects/  artwork, visuals, links, detail drawer, jump index
    skills/    technology marquee
    three/     hero 3D scene
    ui/        buttons, magnetic, tilt, split text, headings, social links
  config/      personal links and delivery settings
  data/        all page content
  hooks/       media queries, active section, navigation
  providers/   smooth scrolling, toasts
  lib/         GSAP setup, optional assets, contact events
```

## Animation, performance and accessibility

- **Desktop:** 3D hero, custom cursor, magnetic buttons, tilt cards and a pinned horizontal project gallery (from 1024×620).
- **Phones and tablets:** vertical project list, no 3D or custom cursor, less blur.
- **Reduced motion:** the preloader, smooth scrolling, 3D, pinning and scroll animations are switched off.
- The 3D scene stops rendering when the hero is off screen.
- Keyboard support includes a skip link, visible focus, focus-trapped menu and dialog, `Esc` to close, and the gallery follows keyboard focus.

Most of the bundle size is Three.js. If load time matters more than the 3D scene, remove `HeroScene` from `Hero.tsx`.

## Deployment

Any static host works.

- **Vercel / Netlify:** import the repository, build command `npm run build`, output directory `dist`, and add the variables above in the project settings.
- **GitHub Pages or shared hosting:** upload `dist/index.html`. It uses hash links only, so it also works from a sub-folder.

After deploying, add your domain as `og:url` (and a share image as `og:image`) in `index.html`.
# kanchan-personal-portfolio
