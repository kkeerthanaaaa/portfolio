# Keerthana K. — Portfolio

React, TypeScript, Vite, Tailwind CSS, Framer Motion and Lucide icons. No backend.

## Run locally
Needs Node.js 22.12 or newer.

    npm install
    npm run dev        # http://localhost:5173
    npm run build      # type-check and build into dist/
    npm run preview    # serve the built site

## Updating
- **Resume:** replace `src/assets/Keerthana-K-Resume.pdf`. It includes your phone number; upload a copy without it if you would rather not publish it.
- **Photo (optional):** add `public/me.jpg` and set `photoFile: 'me.jpg'` in `src/data/site.ts`.

## Editing content
- `src/data/site.ts`: profile, experience, certifications, skills
- `src/data/projects.ts`: featured case studies and the All Projects list
- `src/index.css`: colours and fonts

## Contact form
By default it opens a pre-filled draft in the visitor's email app. To deliver messages from the page,
create a form at a service such as Formspree and set, in `.env.local` or your host's settings:

    VITE_FORM_ENDPOINT=https://formspree.io/f/your-id

Then rebuild and send yourself a test message. The endpoint is visible in the built site, so use one
designed to be public; never put a secret key in a `VITE_` variable.

## Deploy
**Vercel:** push this folder to a GitHub repository, choose *Add New → Project*, import it, keep the
Vite defaults and deploy. `vercel.json` makes page refreshes work.

**Netlify:** import the repository with build command `npm run build` and publish directory `dist`.
`public/_redirects` handles page refreshes.

After deploying, add your real address to `index.html` as `<link rel="canonical">` and `og:url`.
An `og:image` (1200 × 630) will improve link previews.

## Single-file preview
`npm run build:single` writes `dist-single/index.html`, which opens directly in a browser.
