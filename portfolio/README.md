# Lawrence Ogbaji — Developer Portfolio

A responsive React + Vite portfolio with Tailwind CSS, Framer Motion, and Lucide icons.

## Run locally

1. Install Node.js 18 or newer.
2. In this folder, run `npm install`.
3. Run `npm run dev`.
4. Open the local URL printed by Vite (usually http://localhost:5173).

## Personalise before publishing

Open `src/data/site.js` and update:
- `email` with the address you want recruiters to use.
- `linkedin` with your real LinkedIn profile URL.
- `resumeUrl` with a real PDF path such as `/resume.pdf` after placing the file in `public/`.
- Project demo URLs and descriptions where applicable.

The GitHub profile and two repository links are prefilled from project details already provided. Other project entries are presented as selected work, not as claims of deployment or commercial use.

## Contact form

The form uses a validated `mailto:` workflow, so it opens the visitor's email application with the message prefilled. Add a real email address in `src/data/site.js` for it to work. For server-side delivery, connect a form service or your own API endpoint.

## Build

`npm run build`

The production output is written to `dist/`.
