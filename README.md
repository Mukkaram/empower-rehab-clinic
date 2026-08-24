# Empower Rehab Clinic — Website

Frontend-only build (React + Vite + Tailwind CSS), architected for a smooth
future upgrade to a backend + admin panel.

## Getting Started

```bash
npm install
npm run dev       # local dev server
npm run build     # production build -> dist/
npm run preview   # preview the production build locally
```

Deploy `dist/` to Vercel (or any static host) after running `npm run build`,
or connect this repo directly to Vercel for automatic deploys.

## Project Structure

```
src/
  data/            All site content (services, team, blog, reviews, clinic info)
  services/
    dataService.js  <- THE SEAM. Every page reads data through this file.
                        Swap the function bodies here to call a real API
                        later -- no component code needs to change.
  components/       Reusable UI (Navbar, Footer, ServiceCard, FAQAccordion,
                     MapEmbed, WhatsAppWidget, GoniometerArc signature motif, ...)
  pages/            One file per route (Home, Services, ServiceDetail, Team,
                     HealthCorner, BlogPost, About, Contact)
```

## Content You'll Want to Replace

- **Images:** All images in `/public` (hero, team, services, blog, about) are
  placeholder graphics generated to match the brand palette. Swap in real
  photos with the same filenames, or update the paths in
  `src/data/*.js` if you rename files.
- **Map:** `src/data/siteContent.js` -> `clinic.mapEmbedSrc` currently uses a
  generic Google Maps search query. Replace with the exact embed URL from
  Google Maps (Share -> Embed a map) for Punjab Medical Centre once you have it.
- **WhatsApp number / phone / email / address / hours:** all centralized in
  `src/data/siteContent.js` under the `clinic` object -- one place to update.
- **Appointment form:** currently logs to console (frontend-only mode).
  See the comment in `src/services/dataService.js` -> `submitAppointment()`
  for the Formspree integration point (uncomment, add your form ID).

## Fixing Content Later (Services, Team, Blog, Reviews)

Everything lives in `src/data/*.js` as plain arrays of objects, already
shaped like future database rows (`id`, consistent fields). To add/edit:

- New service -> add an object to `src/data/services.js`
- New team member -> add an object to `src/data/team.js`
- New blog post -> add an object to `src/data/blogPosts.js`
- New review -> add an object to `src/data/reviews.js`

## Upgrading to Backend + Admin Panel (Phase 2)

When ready:
1. Build the Express/Prisma/Postgres API (mirrors the shape of the data files here)
2. In `src/services/dataService.js`, replace each function body with a
   `fetch()` call to the new API (examples are commented in the file)
3. No page or component code changes -- they already consume data through
   `dataService.js` via `useEffect` + loading states, exactly as they would
   a real API call.

## Notes

- Colors, fonts, and spacing tokens are defined in `tailwind.config.js`.
- The recurring arc motif (`GoniometerArc.jsx`) represents the joint-angle
  measurement tool physiotherapists use -- used as a section divider and
  background accent throughout.
