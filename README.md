# Amexi Detailing

Premium mobile car-detailing marketing site. Dark, high-contrast design built with **React + TypeScript + Vite + Tailwind CSS**.

## Stack

- **React 18** + **TypeScript**
- **Vite 6** build tool
- **Tailwind CSS 3** (dark theme, custom `ink` + `accent` palette)
- **lucide-react** icons
- Mobile-first, accessible, reduced-motion aware

## Local development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build -> dist/
npm run preview  # preview the build
npm run lint     # eslint
npm run typecheck
```

## Hero background image

The hero looks for a full-bleed image at:

```
public/hero-bg.jpg
```

Drop your generated **Higgsfield** image there (recommended ~2400×1350, dark-toned so the white text stays readable). No code changes needed — it is already wired up in `src/components/Hero.tsx` with dark gradient overlays on top for contrast. If the file is missing, the layered gradients render on their own.

Real gallery photos live in `public/gallery/` and are wired up via `galleryItems` in `src/data/site.ts` (sourced from the client's Urable virtual shop). Add or swap images there.

## Content

All copy, contact details, services, packages, testimonials, and stats live in one place: **`src/data/site.ts`**. Update the `company` object with the real phone, email, and service area before launch.

## Booking form

The contact form works with no backend:

- If `VITE_FORMSPREE_ENDPOINT` is set (see `.env.example`), submissions POST to that Formspree endpoint.
- Otherwise it falls back to opening the visitor's email client via `mailto:`.

Set the env var in Vercel → Project → Settings → Environment Variables if you want server-side form handling.

## CI/CD — Vercel deploys on push to GitHub

This repo is set up to deploy the same way as the other projects: **Vercel's native GitHub integration**. Pushing to the connected branch triggers a production build automatically — no GitHub Actions workflow needed.

`vercel.json` pins the build config so Vercel needs no manual tuning:

```json
{
  "framework": "vite",
  "buildCommand": "npm run build",
  "outputDirectory": "dist"
}
```

### One-time setup

1. Create a GitHub repo and push this project:

   ```bash
   git remote add origin git@github.com:<you>/amexi-detailing.git
   git push -u origin main
   ```

2. In **Vercel → Add New → Project**, import the GitHub repo.
3. Vercel auto-detects **Vite**; confirm build `npm run build`, output `dist`.
4. Deploy. Every subsequent `git push` to `main` ships to production; PRs get preview URLs.

### Environment variables (optional)

| Name | Purpose |
| --- | --- |
| `VITE_FORMSPREE_ENDPOINT` | Formspree form endpoint for the booking form |

## Project structure

```
src/
  components/   # Navbar, Hero, Services, Packages, Gallery, Process, Testimonials, Contact, Footer
  data/site.ts  # all editable content & config
  hooks/        # useReveal scroll animations
  index.css     # theme, utilities, components
public/
  hero-bg.jpg   # <- add your Higgsfield hero image here
  favicon.svg
```
