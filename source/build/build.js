// Builds index.html: bundles the app, writes SEO head tags, and pre-renders the
// page into the HTML so search engines see the full content without running JS.
// Run from the project folder:  node build/build.js
const fs = require("fs"); const path = require("path"); const { execSync } = require("child_process");
const { chromium } = require("playwright");
const ROOT = path.resolve(__dirname, ".."); const B = (f) => path.join(__dirname, f); const O = (f) => path.join(ROOT, f);
const SITE = "https://www.contentyfi.com/";
const TITLE = "Contentify | Personal Branding for Doctors & AI Ads in Surat";
const DESC = "Contentify is a Surat content studio for doctors, clinics and brands: personal branding reels, patient testimonials, cinematic AI ads and video editing.";
const today = new Date().toISOString().slice(0, 10);

execSync(`npx esbuild build/entry.jsx --bundle --minify --define:process.env.NODE_ENV='"production"' --outfile=build/app.js --log-level=warning`, { cwd: ROOT, stdio: "inherit" });
execSync(`npx tailwindcss -c build/tailwind.config.js -i build/in.css -o build/app.css --minify`, { cwd: ROOT, stdio: "pipe" });
const js = fs.readFileSync(B("app.js"), "utf8").replace(/<\/script/g, "<\\/script");
const css = fs.readFileSync(B("app.css"), "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

const head = `<!DOCTYPE html><html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(TITLE)}</title>
<meta name="description" content="${esc(DESC)}">
<link rel="canonical" href="${SITE}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">
<meta name="theme-color" content="#FF5500">
<meta name="author" content="Contentify">
<meta name="geo.region" content="IN-GJ"><meta name="geo.placename" content="Surat">
<meta property="og:type" content="website"><meta property="og:site_name" content="Contentify"><meta property="og:locale" content="en_IN">
<meta property="og:url" content="${SITE}"><meta property="og:title" content="${esc(TITLE)}"><meta property="og:description" content="${esc(DESC)}">
<meta property="og:image" content="${SITE}og-image.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Contentify: personal branding for doctors and AI ads that sell">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(TITLE)}"><meta name="twitter:description" content="${esc(DESC)}"><meta name="twitter:image" content="${SITE}og-image.jpg">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="icon" href="/favicon-48.png" sizes="48x48" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="manifest" href="/site.webmanifest">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap">
<style>${css}</style></head>`;
const page = (rootHtml) => `${head}<body><div id="root">${rootHtml}</div><script>${js}</script></body></html>`;

// Static SEO files
fs.writeFileSync(O("robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`);
/* Sitemap with a <video:video> entry per hosted video, so Google can list them in video results */
const xmlEsc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const jsxSrc = fs.readFileSync(path.join(ROOT, "Contentify.jsx"), "utf8");
const vidTitles = {};
for (const m of jsxSrc.matchAll(/title:\s*"([^"]+)",\s*id:\s*"([\w-]{20,})"/g)) vidTitles[m[2]] ||= m[1];
const vidDir = path.join(ROOT, "videos");
const vidFiles = fs.existsSync(vidDir) ? fs.readdirSync(vidDir).filter((f) => /^[\w-]{20,}\.mp4$/.test(f)).sort() : [];
const vidXml = vidFiles.map((f) => {
  const id = f.replace(/\.mp4$/, "");
  const title = id === "1nDTY7XFqDStjC9x2hCwKF77BT70EVeKC" ? "Doctor testimonial: 550 to 55K followers in 3 months" : (vidTitles[id] || "Contentify video");
  const thumb = fs.existsSync(path.join(ROOT, "covers", `${id}.jpg`)) ? `${SITE}covers/${id}.jpg` : `${SITE}og-image.jpg`;
  let dur = "";
  try { dur = Math.round(parseFloat(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 "${path.join(vidDir, f)}"`).toString())); } catch (e) {}
  return `    <video:video>\n      <video:thumbnail_loc>${thumb}</video:thumbnail_loc>\n      <video:title>${xmlEsc(title)} | Contentify</video:title>\n      <video:description>${xmlEsc(`${title}. Video made by Contentify, a content studio in Surat for doctors, clinics and brands.`)}</video:description>\n      <video:content_loc>${SITE}videos/${f}</video:content_loc>\n${dur ? `      <video:duration>${dur}</video:duration>\n` : ""}      <video:family_friendly>yes</video:family_friendly>\n    </video:video>`;
}).join("\n");
fs.writeFileSync(O("sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">\n  <url>\n    <loc>${SITE}</loc>\n    <lastmod>${today}</lastmod>\n    <image:image><image:loc>${SITE}og-image.jpg</image:loc></image:image>\n${vidXml}\n  </url>\n</urlset>\n`);
fs.writeFileSync(O("site.webmanifest"), JSON.stringify({ name: "Contentify", short_name: "Contentify", start_url: "/", display: "browser", background_color: "#ffffff", theme_color: "#FF5500", icons: [{ src: "/icon-192.png", sizes: "192x192", type: "image/png" }, { src: "/icon-512.png", sizes: "512x512", type: "image/png" }] }, null, 2));
fs.writeFileSync(O("404.html"), `<!DOCTYPE html><html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page not found | Contentify</title><meta name="robots" content="noindex"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;font-family:system-ui,sans-serif;background:#fff;color:#0F0F10;text-align:center}a{display:inline-block;margin-top:20px;background:#FF5500;color:#fff;padding:14px 26px;border-radius:999px;text-decoration:none;font-weight:600}p{color:#52525B}</style></head><body><div><h1>This page doesn't exist.</h1><p>The link may be old or mistyped.</p><a href="/">Go to Contentify</a></div></body></html>`);

(async () => {
  fs.writeFileSync(O("index.html"), page(""));
  const b = await chromium.launch(); const errs = [];
  const p = await b.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" });
  p.on("pageerror", (e) => errs.push(e.message));
  await p.goto("file://" + O("index.html"));
  await p.waitForTimeout(600);
  for (let y = 0; y < 30; y++) { await p.mouse.wheel(0, 900); await p.waitForTimeout(120); }
  await p.waitForTimeout(800);
  let html = await p.evaluate(() => document.getElementById("root").innerHTML);
  await b.close();
  if (errs.length) { console.error("page errors:", errs); process.exit(1); }
  // Keep fade-ins in their starting state so the live page does not flicker on load.
  html = html.replace(/ cf-in\b/g, "");
  fs.writeFileSync(O("index.html"), page(html));
  console.log("index.html", Math.round(fs.statSync(O("index.html")).size / 1024) + " KB");
})();
