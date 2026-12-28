// Generates favicon, app icons, logo.png and the social preview image (og-image.jpg).
const fs = require("fs"); const path = require("path"); const { chromium } = require("playwright");
const OUT = path.resolve(__dirname, "..");
const dataUri = (f) => "data:image/jpeg;base64," + fs.readFileSync(path.join(OUT, f)).toString("base64");
const FLAME = 'M24 2c3 9 12 13 12 26 0 4-1 7-2 9a16 16 0 1 1-28-8c1 4 3 6 6 7-2-8 3-15 9-19-2 5 0 10 4 12 1-9-2-17-1-27zM20 34a8 8 0 1 0 0 16 8 8 0 0 0 0-16z';
const grad = '<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFB020"/><stop offset="1" stop-color="#FF4A1C"/></linearGradient></defs>';
const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#0F0F10"/>${grad}<g transform="translate(14 5) scale(0.9)"><path fill="url(#g)" fill-rule="evenodd" d="${FLAME}"/></g></svg>`;
fs.writeFileSync(path.join(OUT, "favicon.svg"), icon);
const font = "<link href='https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;800&display=swap' rel='stylesheet'>";
const word = (px) => `<span style="display:inline-flex;align-items:flex-end;font-weight:800;letter-spacing:-0.04em;color:#0F0F10;font-size:${px}px;line-height:1">c<svg viewBox="0 0 40 56" style="height:1.25em;width:.62em;margin:0 1px -0.06em">${grad}<path fill="url(#g)" fill-rule="evenodd" d="${FLAME}"/></svg>ntentify</span>`;
const og = `<html><head>${font}<style>*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;font-family:'Plus Jakarta Sans',sans-serif;background:#fff;position:relative;overflow:hidden}
.glow{position:absolute;right:-180px;top:-160px;width:760px;height:760px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,85,0,.22),transparent)}
.wrap{position:absolute;left:72px;top:64px;right:520px}h1{font-size:62px;line-height:1.02;letter-spacing:-0.035em;font-weight:800;color:#0F0F10;margin-top:44px}h1 em{font-style:normal;color:#FF5500}
p{margin-top:24px;font-size:24px;color:#52525B;font-weight:500}.tag{position:absolute;left:72px;bottom:58px;font-size:21px;color:#0F0F10;font-weight:600}.tag b{color:#FF5500}
.phones{position:absolute;right:56px;top:70px;display:flex;gap:18px}.ph{width:205px;height:364px;border-radius:26px;overflow:hidden;box-shadow:0 30px 60px -25px rgba(15,15,16,.45);border:6px solid #fff;outline:1px solid #EAEAEA}.ph img{width:100%;height:100%;object-fit:cover}.ph:nth-child(2){margin-top:80px}</style></head>
<body><div class="glow"></div><div class="wrap">${word(44)}<h1>Personal branding for doctors. <em>AI ads that sell.</em></h1><p>Reels, patient testimonials, cinematic AI ads &amp; video editing.</p></div>
<div class="tag">Surat, Gujarat · <b>contentyfi.com</b></div>
<div class="phones"><div class="ph"><img src="${dataUri("covers/doctor-testimonial.jpg")}"></div><div class="ph"><img src="${dataUri("media/owl-after-poster.jpg")}"></div></div></body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  const shot = async (html, w, h, file, type = "png") => { await p.setViewportSize({ width: w, height: h }); await p.setContent(html, { waitUntil: "networkidle" }); await p.screenshot({ path: path.join(OUT, file), type, ...(type === "jpeg" ? { quality: 86 } : { omitBackground: false }) }); };
  const iconPage = (s) => `<html><body style="margin:0;width:${s}px;height:${s}px">${icon.replace("<svg ", `<svg width="${s}" height="${s}" `)}</body></html>`;
  await shot(iconPage(180), 180, 180, "apple-touch-icon.png");
  await shot(iconPage(192), 192, 192, "icon-192.png");
  await shot(iconPage(512), 512, 512, "icon-512.png");
  await shot(iconPage(48), 48, 48, "favicon-48.png");
  await shot(`<html><head>${font}</head><body style="margin:0;width:600px;height:180px;display:flex;align-items:center;justify-content:center;background:#fff;font-family:'Plus Jakarta Sans'">${word(96)}</body></html>`, 600, 180, "logo.png");
  await shot(og, 1200, 630, "og-image.jpg", "jpeg");
  await b.close();
})();
