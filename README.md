# Suraj Kumar Jha — Portfolio

My personal portfolio: backend and distributed systems work, presented as a dark, aviation-inspired heads-up display.

**Live:** https://portfolio-five-beta-l1lom0piv5.vercel.app

## Highlights

- Radar view of my core areas, each backed by work that proves it
- Featured projects laid out along a flight path
- Fighter and bomber silhouettes drawn in SVG, with no image files
- Contact form that sends email through EmailJS
- Responsive layout with reduced-motion support
- SEO basics: metadata, structured data, sitemap, robots and a generated social preview image

## Tech stack

Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, EmailJS. Deployed on Vercel.

## Getting started

Requires Node.js 24.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command         | What it does                     |
| --------------- | -------------------------------- |
| `npm run dev`   | Start the development server     |
| `npm run build` | Create a production build        |
| `npm start`     | Serve the production build       |
| `npm run lint`  | Check the code with ESLint       |

## Project structure

```
app/
  components/    Page sections, radar and aircraft drawings
  data/          Profile, projects and skills
  layout.tsx     Metadata, fonts and footer
  page.tsx       The single page
public/          Images and resume
```

## Updating content

Text, projects and skills live in [`app/data/content.ts`](app/data/content.ts). To update the resume, replace `public/SurajResume.pdf`.

The contact form's EmailJS service, template and public key are set in [`app/components/contact.tsx`](app/components/contact.tsx). Change them to your own if you reuse this code.
