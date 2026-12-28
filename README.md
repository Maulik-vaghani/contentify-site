# Contentify website

Static site for Contentify: personal branding, AI ads and video editing for doctors and brands.

- `index.html`: the built site (React + Tailwind, bundled into one file)
- `covers/`, `media/`: cover images and Before/After media
- `source/Contentify.jsx`: the React source. Edit `SITE_DATA` at the top to change links, videos, contact details and FAQ.
- `source/build/`: build scripts. `node build/build.js` (run inside `source/`) bundles the app, writes the SEO head tags, robots.txt, sitemap.xml and 404 page, and pre-renders the page into `index.html`; copy the results to the repository root. `node build/assets.js` regenerates the favicon, icons, logo and social preview image.
- `robots.txt`, `sitemap.xml`, `llms.txt`, `og-image.jpg`, icons: SEO and sharing files.

Hosted with GitHub Pages from the default branch.
