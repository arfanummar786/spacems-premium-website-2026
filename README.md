# SpaceMS website

The website for **Space Management Systems (SpaceMS)**, an office furniture and workspace solutions company.
Built with Next.js 16 (App Router, Turbopack), React 19, Tailwind CSS 4, Framer Motion and Lucide icons.

## Run locally

Node.js 20.9 or newer is required. A portable Node 26 LTS was installed for this project at
`%LOCALAPPDATA%\Programs\node-v26.15.0-win-x64`. Add that folder to PATH, or install Node from https://nodejs.org.

```powershell
$env:Path = "$env:LOCALAPPDATA\Programs\node-v26.15.0-win-x64;$env:Path"
npm.cmd install
npm.cmd run dev        # development server: http://localhost:3000
npm.cmd run build      # production build
npm.cmd run start      # serve the production build
```

(`npm.cmd` avoids PowerShell's script execution policy blocking `npm.ps1`.)

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about-us` | About Us |
| `/products` | Product catalogue (all 8 categories) |
| `/products/hat` | HAT – Height Adjustable Table: product film slot, interactive raise/lower demo, benefits, enquiry, related products |
| `/products/[slug]` | Category pages: workstations, office-desks, executive-furniture, conference-tables, ergonomic-seating, soft-seating, storage-solutions |
| `/projects` | Project gallery: real SpaceMS projects plus clearly labelled inspiration imagery, filterable by space type |
| `/manufacturing-capacity` | Manufacturing Capacity |
| `/contact-us` | Contact details, enquiry form, map, experience centres |
| `/api/enquiry` | Enquiry form endpoint (POST) |

## Where to edit content

- `src/data/site.ts`: company facts, contact details, stats (taken from spacems.com)
- `src/data/products.ts`: categories, descriptions, gallery images and image source flags
- `src/data/projects.ts`: projects and photos
- `src/data/hat.ts`: HAT poster and video configuration
- `src/components/hat/HatInteractive.tsx`: interactive HAT drawing (finish colours live in `HAT_FINISH`)
- `public/assets/IMAGE-SOURCES.md`: image sources and licences

## Enquiry forms

Forms validate on the client and on the server (`src/lib/enquiry.ts`), include a honeypot field for spam, and show success and error states.

- **Production:** set `ENQUIRY_WEBHOOK_URL`. Each enquiry is POSTed there as JSON, so you can connect a CRM, Zapier/Make, or an email relay that forwards to enquiries@spacems.com.
- **Without the variable:** enquiries are appended to `.data/enquiries.ndjson`. This works locally but not on serverless hosts.

## HAT product video – status

No authentic SpaceMS HAT film exists yet. The supplied `Height Adjustable Table.mp4` is a **Featherlite-branded** promotional film, so it is not used. The HAT page shows the product photograph as a poster, with a "Product film coming soon" label.

To add an authentic SpaceMS film (white studio, front-facing, 16:9, H.264, 1920×1080, no audio):

1. Save it as `public/assets/video/hat-demo.mp4`.
2. In `src/data/hat.ts`, set `video: "/assets/video/hat-demo.mp4"`.

It will autoplay muted, looped and inline when scrolled into view, with no default controls apart from a discreet play/pause button. It also respects reduced-motion settings.

## Placeholders awaiting approval

- Client logos and testimonials (`src/components/sections/ClientsTestimonials.tsx`)
- HAT product film (see above)
- Authentic SpaceMS product photography to replace the "Illustrative image" stock photos

## Deployment

The site builds to static pages plus one serverless route (`/api/enquiry`). It deploys as-is to Vercel, Netlify or any Node host (`npm run build && npm run start`). Set `ENQUIRY_WEBHOOK_URL` in the host's environment variables.
