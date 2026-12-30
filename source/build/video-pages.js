// Builds one small, fast watch page per hosted video (work/<slug>/index.html) and a
// /work/ hub page that links to all of them. Each watch page has the video as its main
// content plus VideoObject + BreadcrumbList structured data, so Google can index the
// video and show it with a thumbnail. Called from build.js.
const fs = require("fs"); const path = require("path"); const { execSync } = require("child_process");

const UPLOAD_DATE = "2026-12-29T10:00:00+05:30"; // when these videos went live on contentyfi.com

/* Page title (H1) and description for each video, keyed by Drive id.
   Keep every line true: only facts the site already states. */
const KL = "Karma and Luck, a jewelry brand in the USA";
const COCO = "COCONEAT virgin coconut oil";
const PAGES = {
  // Karma and Luck: holiday and collection films
  "1ITPSY6BfCcO1d4sA3XaVP6irDT5nwWz3": ["karma-and-luck-holiday-film", "Karma and Luck Holiday Film (4K)", `A 4K cinematic holiday film made by Contentify for ${KL}, part of their holiday campaign.`],
  "1MGgQD0rLm5ke7Qh-V1yHBhGco2g-Xn1e": ["karma-and-luck-cinematic-30s", "Karma and Luck 30-Second Cinematic Film (4K)", `A 30-second cinematic film for ${KL}, made by Contentify for paid social and Reels.`],
  "1W3LcGUgPb7hArwhFxS2hyCfaQKom1pum": ["karma-and-luck-santa-delivers-meaning", "“Santa Delivers Meaning”: Karma and Luck Holiday Film (4K)", `“Santa Delivers Meaning” is a 4K holiday story film made by Contentify for ${KL}.`],
  "14n09eq1zJA-0X8PnBK1paDd157yKUWly": ["karma-and-luck-omamori-black-friday", "Omamori Black Friday Film for Karma and Luck (4K)", `A 4K Black Friday film for the Omamori collection by ${KL}, made by Contentify.`],
  "14cRJYoVnLmVlHqMGKB7euteTY7ORykLM": ["karma-and-luck-omamori", "Omamori Collection Film for Karma and Luck", `A cinematic film for the Omamori collection by ${KL}, made by Contentify.`],
  "1yFG7vWSlwRLkjGM3b8tmTtJ9T0gsg3PR": ["karma-and-luck-jade-tree", "Jade Tree Jewelry Film for Karma and Luck", `A cinematic jewelry film for the Jade Tree piece by ${KL}, made by Contentify.`],
  "1NXxcIONX5EBTAUKuq-4BV2jJnuv7kXIL": ["karma-and-luck-kalli-collection", "Kalli Collection Launch Film for Karma and Luck", `A collection launch film for the Kalli collection by ${KL}, made by Contentify.`],
  "1A7sPUlunkk8CG08qM1yenJO6OgKZlnZR": ["karma-and-luck-hanukkah", "Hanukkah Jewelry Film for Karma and Luck", `A Hanukkah holiday jewelry film made by Contentify for ${KL}.`],
  "176Q-Dvs_jq2sSl0HPbgkptClAuU2FFFr": ["karma-and-luck-cinematic-jewelry-ad", "Cinematic Jewelry Ad for Karma and Luck", `A cinematic jewelry ad for ${KL}: macro sparkle, slow light sweeps and luxury pacing that make every piece feel precious.`],
  // Cinematic AI ad
  "16d3_ZOZWHyI3iEU_wWU8ou-wMxOH1qoS": ["hair-passes-hair-stays-cinematic-ai-ad", "“Hair Passes, Hair Stays”: Cinematic AI Ad for a Coconut Hair Oil", "A cinematic AI film for a coconut hair oil, built around one memorable line. Made by Contentify with AI visuals, motion, sound and editing."],
  // COCONEAT motion reels
  "1R8rOSwroo7SBti3KLG_YKkjbL9octQAN": ["coconeat-drop-of-nature-motion-reel", "“For the Purest Drop of Nature”: COCONEAT Motion Reel", `A motion reel for ${COCO} with kinetic type and snappy product motion, made by Contentify.`],
  "1Mnd-rOzfA2nPvPoFyO9Iyprm0mfnR_dc": ["coconeat-motion-reel-1", "COCONEAT Motion Reel 1", `A short motion ad for ${COCO}, with kinetic type and product motion that land before the scroll.`],
  "1c-tD0IMtEoQ-0gzj8vl25_HrHZhTrsMX": ["coconeat-motion-reel-2", "COCONEAT Motion Reel 2", `A short motion ad for ${COCO}, with kinetic type and product motion that land before the scroll.`],
  "1J5NmbRtQLXZ_6sKf0O7samLwAJk2x2Ne": ["coconeat-motion-reel-3", "COCONEAT Motion Reel 3", `A short motion ad for ${COCO}, with kinetic type and product motion that land before the scroll.`],
  "1DWM0q5ufvzMIhmFhv42sx_e79gYqqveE": ["coconeat-motion-reel-4", "COCONEAT Motion Reel 4", `A short motion ad for ${COCO}, with kinetic type and product motion that land before the scroll.`],
  "1oGs2dGj1goLy307j9jqpzTN0X7t2A8tL": ["coconeat-motion-reel-5", "COCONEAT Motion Reel 5", `A short motion ad for ${COCO}, with kinetic type and product motion that land before the scroll.`],
  "17NPsG53i69phZtbx7VUUXiXDQkQuIDXz": ["coconeat-motion-reel-7", "COCONEAT Motion Reel 7", `A short motion ad for ${COCO}, with kinetic type and product motion that land before the scroll.`],
  // COCONEAT Hindi AI UGC ads
  "15QIjCBPdBjTuj4pNrit4CHIrs9Z58rVr": ["coconeat-hindi-ugc-220-vs-700", "₹220 vs ₹700: Hindi AI UGC Ad for COCONEAT", `A creator-style Hindi AI UGC ad for ${COCO}, built around a price comparison.`],
  "15A3vt6KcwbCXZqw21QscMSBsLPJbCcrQ": ["coconeat-hindi-ugc-jam-gaya-matlab-asli", "“जम गया मतलब असली”: Hindi AI UGC Ad for COCONEAT", `A creator-style Hindi AI UGC ad for ${COCO}: if it sets, it's real.`],
  "191NmxKnu7M_f207FZ3luXIQDGKl9dufu": ["coconeat-hindi-ugc-comb-test", "“कंघी टेस्ट” (Comb Test): Hindi AI UGC Ad for COCONEAT", `A creator-style Hindi AI UGC ad for ${COCO}, built around a comb test.`],
  "1IM3wL40b_95ItfLeKW4xGvy31ivYvLgu": ["coconeat-hindi-ugc-hostel-ke-baal", "“हॉस्टल के बाल” (Hostel Hair): Hindi AI UGC Ad for COCONEAT", `A creator-style Hindi AI UGC ad for ${COCO}, about hair care in a hostel.`],
  "1hoHj-dpAdj0t0dSrpmuM47CN1OZ4NYdB": ["coconeat-hindi-ugc-mummy-ka-verdict", "“मम्मी का वर्डिक्ट” (Mummy's Verdict): Hindi AI UGC Ad for COCONEAT", `A creator-style Hindi AI UGC ad for ${COCO}, with a family verdict.`],
  "1McRHHbcrWs_Uuw48OXUFyf7tGeZNsEAm": ["coconeat-hindi-ugc-bhai-log-ye-suno", "“भाई लोग, ये सुनो”: Hindi AI UGC Ad for COCONEAT", `A creator-style Hindi AI UGC ad for ${COCO}, spoken straight to camera.`],
  "142aTMhL-wB8AoK3ilkz_imQqRycfB7zw": ["coconeat-hindi-ugc-baby-ki-malish", "“बेबी की मालिश” (Baby Massage): Hindi AI UGC Ad for COCONEAT", `A creator-style Hindi AI UGC ad for ${COCO}, about baby massage.`],
  // Patient testimonial films (clinics in Gujarat)
  "1m-g4WAqTCcyMKKn6Gj7akM_Nx2ENpVoT": ["hair-fall-patient-testimonial-dr-kaushik-savaliya", "Hair Fall Patient Testimonial · Dr. Kaushik Savaliya", "A patient testimonial film about hair fall treatment with Dr. Kaushik Savaliya, edited by Contentify for trust and clarity. In Gujarati."],
  "1ORNfeKcmYoOgCeUBnR-JepoSB3J7PlKu": ["patient-story-dr-vishal-pandya", "Patient Story · Dr. Vishal Pandya", "A patient testimonial film for Dr. Vishal Pandya, edited by Contentify: a real patient story, told clearly and without hype."],
  "1FJVkGclOqVQjZ19Plsgh_oBz17YWPyqF": ["satva-homeopathic-patient-testimonials", "SATVA Homeopathic Patient Testimonials", "Patient testimonials for SATVA Homeopathic, edited by Contentify for trust and clarity."],
  "1KudJrLLbh3zMVTvkTqNwq5918g1YkdS9": ["ringworm-patient-testimonial", "6 Months of Ringworm (ધાધર): Patient Testimonial", "A patient who lived with ringworm (ધાધર) for 6 months shares their experience. Patient testimonial film edited by Contentify. In Gujarati."],
  "13XvZjSxah_0tppGPoK-ZucL0GVrnXniB": ["kapira-hair-tincture-patient-testimonial", "KAPIRA Hair Tincture: Patient Testimonial", "Patients talk about hair fall and white hair results with KAPIRA hair tincture. Testimonial film edited by Contentify. In Gujarati."],
  "1N9Ts-U5SUu7peYWfSJIQ_wp2rrd_LO0d": ["pregnancy-x-and-y-explained", "Pregnancy, X & Y Chromosomes Explained", "A doctor-led educational video explaining X and Y chromosomes in pregnancy, edited by Contentify."],
  // Doctor testimonial about Contentify
  "1nDTY7XFqDStjC9x2hCwKF77BT70EVeKC": ["doctor-testimonial-550-to-55k-followers", "Doctor Testimonial: From 550 to 55K Followers in 3 Months", "Dr. Pratik Sorathiya (Sahajanand Homeopathic, Mota Varachha, Surat) and Dr. Pratik Nakum (Rajkot) talk about working with Contentify: from 550 to 55K Instagram followers in 3 months. In Gujarati, with on-screen captions."],
};

/* Shorter <title> for pages whose H1 is too long for Google's title space (60 chars) */
const SHORT = {
  "1W3LcGUgPb7hArwhFxS2hyCfaQKom1pum": "Santa Delivers Meaning: Karma and Luck Film",
  "14n09eq1zJA-0X8PnBK1paDd157yKUWly": "Omamori Black Friday Film, Karma and Luck",
  "16d3_ZOZWHyI3iEU_wWU8ou-wMxOH1qoS": "Hair Passes, Hair Stays: Cinematic AI Ad",
  "1R8rOSwroo7SBti3KLG_YKkjbL9octQAN": "Purest Drop of Nature: COCONEAT Motion Reel",
  "15QIjCBPdBjTuj4pNrit4CHIrs9Z58rVr": "₹220 vs ₹700: COCONEAT Hindi AI UGC Ad",
  "15A3vt6KcwbCXZqw21QscMSBsLPJbCcrQ": "जम गया मतलब असली: COCONEAT AI UGC Ad",
  "191NmxKnu7M_f207FZ3luXIQDGKl9dufu": "Comb Test (कंघी टेस्ट): COCONEAT AI UGC Ad",
  "1IM3wL40b_95ItfLeKW4xGvy31ivYvLgu": "Hostel Hair (हॉस्टल के बाल): COCONEAT UGC Ad",
  "1hoHj-dpAdj0t0dSrpmuM47CN1OZ4NYdB": "Mummy's Verdict: COCONEAT Hindi AI UGC Ad",
  "1McRHHbcrWs_Uuw48OXUFyf7tGeZNsEAm": "भाई लोग, ये सुनो: COCONEAT Hindi AI UGC Ad",
  "142aTMhL-wB8AoK3ilkz_imQqRycfB7zw": "Baby Massage (बेबी की मालिश): COCONEAT UGC Ad",
  "1m-g4WAqTCcyMKKn6Gj7akM_Nx2ENpVoT": "Hair Fall Patient Testimonial, Dr. Kaushik Savaliya",
  "1nDTY7XFqDStjC9x2hCwKF77BT70EVeKC": "Doctor Testimonial: 550 to 55K Followers",
  "1KudJrLLbh3zMVTvkTqNwq5918g1YkdS9": "Ringworm (ધાધર) Patient Testimonial",
};
const META = {
  "1nDTY7XFqDStjC9x2hCwKF77BT70EVeKC": "Two homeopaths from Surat and Rajkot on working with Contentify: from 550 to 55K Instagram followers in 3 months. In Gujarati.",
};
const pageTitle = (id, h1) => { for (const t of [`${h1} | Contentify`, `${SHORT[id] || ""} | Contentify`, SHORT[id] || "", h1]) if (t && !t.startsWith(" |") && t.length <= 60) return t; return (SHORT[id] || h1).slice(0, 60); };

/* Body text per category, taken from what the homepage already says */
const STEPS = [
  ["Audit & Hook Strategy", "We study your niche, competitors and audience to find the angles that earn attention."],
  ["Scripting & Storyboarding", "Every video is written before it's filmed: hooks, beats and a clear call to action."],
  ["AI Visuals & Precision Editing", "Cinematic AI visuals and retention-first edits, polished frame by frame."],
  ["Publish, Scale & Convert Leads", "We post, measure and double down on what turns viewers into enquiries."],
];
const ABOUT_CAT = {
  "Patient Testimonials": ["Patient testimonial films for clinics", "Real patient stories, edited for trust and clarity, not hype. Contentify edits patient testimonial films for doctors and clinics in Gujarat, with captions so the story lands even with the sound off. Every cut earns the next second of attention, so viewers stay to the end and trust the clinic before they ever walk in."],
  "Testimonials": ["Personal branding for doctors", "End-to-end face-to-camera content systems for professionals. You teach, we package it, so your audience trusts you before they ever walk in. Contentify has grown Instagram audiences for homeopathy practices in Surat and Rajkot, with clear guidelines and content tips, hands-on support at every step and content that reaches patients across the city."],
  "International Clients": ["Cinematic films for jewelry brands", "Commercial-grade ads without the commercial-grade shoot. For Karma and Luck in the USA, Contentify makes 4K cinematic films for holiday campaigns, Black Friday and collection launches: macro sparkle, slow light sweeps and luxury pacing that make every piece feel precious."],
  "Cinematic Jewelry": ["Cinematic jewelry ads", "Commercial-grade ads without the commercial-grade shoot. You send a simple product photo and Contentify turns it into a ready-to-post video ad with AI visuals, motion, music and editing: macro sparkle, slow light sweeps and luxury pacing that make every piece feel precious."],
  "Cinematic AI Ads": ["Cinematic AI ads", "Commercial-grade ads without the commercial-grade shoot. You send a simple product photo and Contentify turns it into a ready-to-post video ad with AI visuals, motion, music and editing, so you get a premium ad without a photoshoot, studio or film crew."],
  "Motion Ads": ["Dynamic motion ads", "Motion reels with kinetic type and snappy product motion that land before the scroll. Contentify plans the hook, writes the beats and edits every frame for vertical Reels and paid social, from a simple product photo."],
  "AI UGC Ads": ["Hindi AI UGC ads", "Creator-style Hindi ads (comb tests, price comparisons, family verdicts) with a real UGC feel at AI speed. Contentify writes the script, creates the AI visuals and edits each ad for Reels and paid social, so a brand gets many ad angles to test without booking creators."],
};

const SLUGS = Object.fromEntries(Object.entries(PAGES).map(([id, [slug]]) => [id, slug]));

const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const isoDur = (s) => { s = Math.round(s); const m = Math.floor(s / 60), r = s % 60; return `PT${m ? m + "M" : ""}${r}S`; };
const fmtDur = (s) => { s = Math.round(s); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };

function buildVideoPages({ ROOT, SITE, siteData }) {
  const vidDir = path.join(ROOT, "videos");
  const brand = siteData.brand || {};
  const wa = `https://wa.me/${brand.whatsappNumber || "918490802451"}`;

  // Collect every video with its collection, in site order
  const list = [];
  for (const col of siteData.portfolio || []) {
    for (const v of col.videos || []) list.push({ id: v.id, cover: v.cover, col, ratio: col.ratio || "9:16" });
  }
  const dt = (siteData.doctorTestimonials || [])[0];
  if (dt) {
    const id = (String(dt.video).match(/file\/d\/([\w-]+)/) || [])[1];
    if (id) list.push({ id, cover: dt.poster || `covers/${id}.jpg`, ratio: dt.ratio || "9:16", col: { title: "Doctor Testimonials", category: "Testimonials", client: dt.title } });
  }

  const missing = list.filter((v) => !PAGES[v.id]).map((v) => v.id);
  if (missing.length) throw new Error(`video-pages.js has no page entry for: ${missing.join(", ")}`);

  for (const v of list) {
    const [slug, h1, about] = PAGES[v.id];
    Object.assign(v, { slug, h1, about, url: `${SITE}work/${slug}/`, file: `${SITE}videos/${v.id}.mp4` });
    const fp = path.join(vidDir, `${v.id}.mp4`);
    if (!fs.existsSync(fp)) throw new Error(`missing video file videos/${v.id}.mp4`);
    v.duration = parseFloat(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 "${fp}"`).toString());
    const coverPath = path.join(ROOT, v.cover || "");
    v.thumb = v.cover && fs.existsSync(coverPath) ? `${SITE}${v.cover}` : `${SITE}og-image.jpg`;
  }

  const css = `*{box-sizing:border-box}body{margin:0;font-family:"Plus Jakarta Sans",system-ui,-apple-system,sans-serif;color:#0F0F10;background:#fff;-webkit-font-smoothing:antialiased}
a{color:inherit}.wrap{max-width:1080px;margin:0 auto;padding:0 20px}
header{position:sticky;top:0;z-index:5;background:rgba(255,255,255,.9);backdrop-filter:blur(10px);border-bottom:1px solid #EAEAEA}
header .wrap{display:flex;align-items:center;justify-content:space-between;min-height:64px;gap:12px}
.logo{display:inline-flex;align-items:center;gap:8px;min-height:44px;text-decoration:none;font-weight:800;font-size:20px;letter-spacing:-.02em}.logo img{width:30px;height:30px;border-radius:8px}
.back{display:inline-flex;align-items:center;min-height:44px;font-size:14px;font-weight:600;color:#52525B;text-decoration:none}.back:hover{color:#FF5500}
.crumbs{font-size:13px;color:#71717A;padding:18px 0 0}.crumbs a{text-decoration:none;display:inline-block;padding:14px 0}.crumbs a:hover{color:#FF5500}
.grid{display:grid;gap:28px;padding:6px 0 48px}@media(min-width:860px){.grid{grid-template-columns:minmax(0,420px) 1fr;gap:48px;align-items:start}.grid.wide{grid-template-columns:minmax(0,640px) 1fr}}
.player{position:relative;background:#000;border-radius:22px;overflow:hidden;width:100%;aspect-ratio:9/16;max-height:82vh;margin:0 auto}.wide .player{aspect-ratio:16/9;max-height:none}
.player video{width:100%;height:100%;object-fit:contain;display:block;background:#000}
.start{position:absolute;inset:0;border:0;padding:0;background:#000;cursor:pointer}.start img{width:100%;height:100%;object-fit:cover;display:block}
.start span{position:absolute;left:50%;top:50%;width:78px;height:78px;margin:-39px 0 0 -39px;border-radius:50%;background:#fff;color:#FF5500;display:flex;align-items:center;justify-content:center;box-shadow:0 18px 40px -10px rgba(0,0,0,.5)}
.bar{position:absolute;left:0;right:0;bottom:0;padding:30px 12px 10px;background:linear-gradient(to top,rgba(0,0,0,.75),rgba(0,0,0,.3),transparent);transition:opacity .3s;color:#fff}.bar.off{opacity:0;pointer-events:none}
.bar input{-webkit-appearance:none;appearance:none;width:100%;height:18px;background:transparent;cursor:pointer;display:block;margin:0}
.bar input::-webkit-slider-runnable-track{height:3px;border-radius:9px;background:linear-gradient(to right,#FF5500 var(--p,0%),rgba(255,255,255,.35) var(--p,0%))}
.bar input::-moz-range-track{height:3px;border-radius:9px;background:linear-gradient(to right,#FF5500 var(--p,0%),rgba(255,255,255,.35) var(--p,0%))}
.bar input::-webkit-slider-thumb{-webkit-appearance:none;width:12px;height:12px;margin-top:-4.5px;border-radius:50%;background:#fff}.bar input::-moz-range-thumb{width:12px;height:12px;border:0;border-radius:50%;background:#fff}
.row{display:flex;align-items:center;gap:4px;margin-top:2px}.row button{width:42px;height:42px;border:0;border-radius:50%;background:transparent;color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer}.row button:hover{background:rgba(255,255,255,.15)}
.row .t{font-size:12px;font-variant-numeric:tabular-nums;opacity:.85}.row .sp{flex:1}
.spin{position:absolute;right:12px;top:12px;width:20px;height:20px;border-radius:50%;border:2px solid rgba(255,255,255,.25);border-top-color:#FF5500;animation:r 1s linear infinite;display:none}@keyframes r{to{transform:rotate(360deg)}}
.tag{display:inline-flex;align-items:center;gap:8px;border:1px solid #EAEAEA;border-radius:999px;padding:5px 12px;font-size:13px;color:#52525B}.tag i{width:6px;height:6px;border-radius:50%;background:#FF5500}
h1{font-size:clamp(27px,3.6vw,38px);line-height:1.08;letter-spacing:-.03em;margin:16px 0 0;font-weight:800}
.about{font-size:17px;line-height:1.65;color:#52525B;margin:18px 0 0}
.facts{display:flex;flex-wrap:wrap;gap:8px;margin:20px 0 0;padding:0;list-style:none}.facts li{background:#FFF4EE;color:#E04A00;border-radius:999px;padding:6px 12px;font-size:13px;font-weight:600}
.cta{margin:30px 0 0;padding:24px;border-radius:22px;background:#0F0F10;color:#fff}.cta p{margin:0;font-size:20px;font-weight:800;letter-spacing:-.02em;line-height:1.25}.cta small{display:block;margin-top:8px;font-size:14px;color:rgba(255,255,255,.65);font-weight:400;letter-spacing:0}
.btns{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:0 22px;border-radius:999px;font-weight:700;font-size:15px;text-decoration:none}
.btn.o{background:#FF5500;color:#fff}.btn.o:hover{background:#E04A00}.btn.w{background:#25D366;color:#fff}.btn.l{border:1px solid #EAEAEA;color:#0F0F10;background:#fff}.btn.l:hover{border-color:#FF5500;color:#FF5500}
.info{max-width:760px;padding:0 0 44px}.info h2{font-size:22px;letter-spacing:-.02em;margin:30px 0 10px}.info p,.info li{font-size:16px;line-height:1.7;color:#52525B}.info ol{padding-left:22px;margin:0}.info li{margin:8px 0}.info b{color:#0F0F10}
.more{border-top:1px solid #EAEAEA;padding:40px 0 56px}.more h2{font-size:24px;letter-spacing:-.02em;margin:0 0 20px}
.cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}@media(min-width:700px){.cards{grid-template-columns:repeat(4,minmax(0,1fr))}}
.card{text-decoration:none;display:block}.card .im{position:relative;aspect-ratio:9/16;border-radius:16px;overflow:hidden;background:#F4F4F5}.card .im.h{aspect-ratio:16/9}.card img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .5s}.card:hover img{transform:scale(1.04)}
.card .d{position:absolute;right:8px;bottom:8px;background:rgba(0,0,0,.6);color:#fff;border-radius:999px;font-size:12px;padding:3px 8px;font-weight:600}
.card b{display:block;margin-top:10px;font-size:14px;line-height:1.35;font-weight:700}.card span.c{display:block;margin-top:3px;font-size:13px;color:#71717A}
.sec{padding:8px 0 40px}.sec h2{font-size:22px;letter-spacing:-.02em;margin:24px 0 16px}
footer{border-top:1px solid #EAEAEA;padding:28px 0 40px;font-size:13px;color:#71717A;text-align:center}footer a{display:inline-block;padding:12px 8px;text-decoration:none}footer a:hover{color:#FF5500}`;

  const playIcon = `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5z"/></svg>`;
  const playerJs = `(function(){var b=document.querySelector('.player');if(!b)return;var s=b.querySelector('.start'),v=b.querySelector('video'),bar=b.querySelector('.bar'),r=bar.querySelector('input'),t=bar.querySelector('.t'),pp=bar.querySelector('.pp'),mu=bar.querySelector('.mu'),fs=bar.querySelector('.fs'),sp=b.querySelector('.spin'),h;
var P='${playIcon.replace(/'/g, "\\'")}',Q='<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4.5" width="4" height="15" rx="1"/><rect x="14" y="4.5" width="4" height="15" rx="1"/></svg>',V='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>',M='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="m22 9-6 6"/><path d="m16 9 6 6"/></svg>';
function f(x){x=Math.max(0,Math.floor(x||0));return Math.floor(x/60)+':'+('0'+x%60).slice(-2)}
function show(){bar.classList.remove('off');clearTimeout(h);h=setTimeout(function(){if(!v.paused)bar.classList.add('off')},2200)}
function tog(){v.paused?v.play():v.pause();show()}
s.addEventListener('click',function(){s.remove();v.hidden=false;bar.hidden=false;sp.style.display='block';v.play().catch(function(){});show()});
v.addEventListener('click',tog);pp.addEventListener('click',tog);b.addEventListener('mousemove',function(){if(!s.isConnected)show()});
v.addEventListener('play',function(){pp.innerHTML=Q;pp.setAttribute('aria-label','Pause');show()});
v.addEventListener('pause',function(){pp.innerHTML=P;pp.setAttribute('aria-label','Play');bar.classList.remove('off');clearTimeout(h)});
v.addEventListener('waiting',function(){sp.style.display='block'});['playing','canplay'].forEach(function(e){v.addEventListener(e,function(){sp.style.display='none'})});
v.addEventListener('timeupdate',function(){var d=v.duration||0,p=d?v.currentTime/d*100:0;r.value=Math.round(p*10);r.style.setProperty('--p',p+'%');t.textContent=f(v.currentTime)+' / '+f(d)});
r.addEventListener('input',function(){if(v.duration){v.currentTime=r.value/1000*v.duration;show()}});
mu.addEventListener('click',function(){v.muted=!v.muted;mu.innerHTML=v.muted?M:V;mu.setAttribute('aria-label',v.muted?'Unmute':'Mute');show()});
fs.addEventListener('click',function(){if(document.fullscreenElement)return document.exitFullscreen();if(b.requestFullscreen)b.requestFullscreen().catch(function(){v.webkitEnterFullscreen&&v.webkitEnterFullscreen()});else if(v.webkitEnterFullscreen)v.webkitEnterFullscreen()});
v.addEventListener('error',function(){sp.style.display='none';t.textContent='Video could not load'})})();`;

  const head = (title, desc, url, image, extraLd, ogType = "video.other") => `<!DOCTYPE html><html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">
<meta name="theme-color" content="#FF5500">
<meta property="og:type" content="${ogType}"><meta property="og:site_name" content="Contentify"><meta property="og:locale" content="en_IN">
<meta property="og:url" content="${url}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${image}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${image}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="icon" href="/favicon-48.png" sizes="48x48" type="image/png"><link rel="icon" href="/favicon-96.png" sizes="96x96" type="image/png"><link rel="shortcut icon" href="/favicon.ico"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap">
<style>${css}</style>
<script type="application/ld+json">${JSON.stringify(extraLd).replace(/</g, "\\u003c")}</script>
</head>`;

  const header = `<header><div class="wrap"><a class="logo" href="/" aria-label="Contentify home"><img src="/apple-touch-icon.png" alt="" width="30" height="30">Contentify</a><a class="back" href="/work/">← All work</a></div></header>`;
  const footer = `<footer><div class="wrap"><a href="/">Home</a> · <a href="/work/">All work</a> · <a href="/#contact">Contact</a> · <a href="${wa}" rel="noopener" target="_blank">WhatsApp</a><br>© ${new Date().getFullYear()} Contentify · ${esc(brand.address || "Surat, Gujarat")}</div></footer>`;
  const org = { "@type": "Organization", "@id": `${SITE}#organization`, name: "Contentify", url: SITE, logo: `${SITE}logo.png` };

  const card = (o, k = 9) => `<a class="card" href="/work/${o.slug}/"><span class="im${o.ratio === "16:9" ? " h" : ""}"><img src="/${o.cover}" alt="" loading="${k < 4 ? "eager" : "lazy"}" decoding="async" width="${o.ratio === "16:9" ? 640 : 360}" height="${o.ratio === "16:9" ? 360 : 640}"><span class="d">${fmtDur(o.duration)}</span></span><b>${esc(o.h1)}</b><span class="c">${esc(o.col.category)}</span></a>`;

  const out = [];
  for (const v of list) {
    const wide = v.ratio === "16:9";
    const related = [...list.filter((o) => o.col === v.col && o !== v), ...list.filter((o) => o.col !== v.col && o.col.category === v.col.category), ...list.filter((o) => o.col !== v.col && o.col.category !== v.col.category)].slice(0, 4);
    const title = pageTitle(v.id, v.h1);
    const meta = META[v.id] || v.about;
    const [catH, catP] = ABOUT_CAT[v.col.category] || ABOUT_CAT["Cinematic AI Ads"];
    const ld = {
      "@context": "https://schema.org",
      "@graph": [
        { "@type": "VideoObject", "@id": `${v.url}#video`, name: v.h1, description: v.about, thumbnailUrl: [v.thumb], uploadDate: UPLOAD_DATE, duration: isoDur(v.duration), contentUrl: v.file, embedUrl: v.url, publisher: org, ...(v.col.client ? { about: v.col.client } : {}) },
        { "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE },
          { "@type": "ListItem", position: 2, name: "Work", item: `${SITE}work/` },
          { "@type": "ListItem", position: 3, name: v.h1, item: v.url },
        ] },
        { "@type": "WebPage", "@id": v.url, url: v.url, name: title, primaryImageOfPage: v.thumb, isPartOf: { "@type": "WebSite", name: "Contentify", url: SITE } },
      ],
    };
    const facts = [v.col.category, v.col.client, v.col.region, fmtDur(v.duration), wide ? "16:9" : "9:16 vertical"].filter((x) => x && !/^\[/.test(x));
    const html = `${head(title, meta, v.url, v.thumb, ld)}<body>${header}
<main class="wrap">
<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> › <a href="/work/">Work</a> › <span>${esc(v.h1)}</span></nav>
<div class="grid${wide ? " wide" : ""}">
<div class="player">
<button class="start" aria-label="Play ${esc(v.h1)}"><img src="/${v.cover}" alt="${esc(v.h1)}" width="${wide ? 1280 : 720}" height="${wide ? 720 : 1280}" fetchpriority="high"><span>${playIcon.replace(/18/g, "30")}</span></button>
<video src="/videos/${v.id}.mp4" poster="/${v.cover}" playsinline preload="none" hidden title="${esc(v.h1)}"></video>
<span class="spin" aria-hidden="true"></span>
<div class="bar" hidden><input type="range" min="0" max="1000" value="0" aria-label="Seek"><div class="row"><button class="pp" aria-label="Play">${playIcon}</button><span class="t">0:00 / ${fmtDur(v.duration)}</span><span class="sp"></span><button class="mu" aria-label="Mute"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg></button><button class="fs" aria-label="Full screen"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/></svg></button></div></div>
</div>
<div>
<span class="tag"><i></i>${esc(v.col.title)}</span>
<h1>${esc(v.h1)}</h1>
<p class="about">${esc(v.about)}</p>
<ul class="facts">${facts.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
<div class="cta"><p>Want videos like this for your clinic or brand?<small>Contentify is a content studio in Surat for doctors, clinics and brands. Free 30-minute strategy call, reply within 24 hours.</small></p>
<div class="btns"><a class="btn o" href="/#contact">Book a free strategy call →</a><a class="btn w" href="${wa}?text=${encodeURIComponent(`Hi Contentify, I saw "${v.h1}" on your website and want to talk about videos for my business.`)}" target="_blank" rel="noopener">Chat on WhatsApp</a></div></div>
</div>
</div>
<section class="info">
<h2>${esc(catH)}</h2>
<p>${esc(catP)}</p>
<h2>How Contentify makes videos like this</h2>
<ol>${STEPS.map(([h, d]) => `<li><b>${esc(h)}</b> ${esc(d)}</li>`).join("")}</ol>
<p>Contentify is a content studio at ${esc(brand.address || "Surat, Gujarat")}. We work with doctors and clinics across Gujarat and India, and with brands in the USA. Message us on WhatsApp at ${esc(brand.phoneDisplay || "+91 84908 02451")} or email ${esc(brand.email || "contentyfi@gmail.com")}; we reply within 24 hours.</p>
</section>
</main>
<section class="more"><div class="wrap"><h2>More videos like this</h2><div class="cards">${related.map((o) => card(o)).join("")}</div>
<div class="btns" style="margin-top:24px"><a class="btn l" href="/work/">See all ${list.length} videos</a></div></div></section>
${footer}
<script>${playerJs}</script>
</body></html>`;
    const dir = path.join(ROOT, "work", v.slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), html);
    out.push(v);
  }

  // /work/ hub page, grouped by collection
  const groups = [];
  for (const v of list) { let g = groups.find((x) => x.col === v.col); if (!g) groups.push(g = { col: v.col, items: [] }); g.items.push(v); }
  const hubUrl = `${SITE}work/`;
  const hubTitle = "Our Work: Patient Testimonials & AI Ads | Contentify";
  const hubDesc = `Watch ${list.length} videos by Contentify, Surat: patient testimonial films, doctor testimonials, cinematic jewelry films, AI ads and Hindi AI UGC ads.`;
  const hubLd = { "@context": "https://schema.org", "@graph": [
    { "@type": "CollectionPage", "@id": hubUrl, url: hubUrl, name: hubTitle, description: hubDesc, isPartOf: { "@type": "WebSite", name: "Contentify", url: SITE } },
    { "@type": "ItemList", itemListElement: list.map((v, i) => ({ "@type": "ListItem", position: i + 1, url: v.url, name: v.h1 })) },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE }, { "@type": "ListItem", position: 2, name: "Work", item: hubUrl }] },
  ] };
  const hub = `${head(hubTitle, hubDesc, hubUrl, `${SITE}og-image.jpg`, hubLd, "website")}<body>${header.replace('<a class="back" href="/work/">← All work</a>', '<a class="back" href="/">← Home</a>')}
<main class="wrap">
<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> › <span>Work</span></nav>
<span class="tag"><i></i>${list.length} videos</span>
<h1>Our work, in motion.</h1>
<p class="about" style="max-width:640px">${esc(hubDesc)}</p>
<div class="btns" style="margin-top:22px"><a class="btn o" href="/#contact">Book a free strategy call →</a><a class="btn w" href="${wa}" target="_blank" rel="noopener">Chat on WhatsApp</a></div>
${groups.map((g, gi) => `<section class="sec"><h2>${esc(g.col.title)}</h2><div class="cards">${g.items.map((o, k) => card(o, gi ? 9 : k)).join("")}</div></section>`).join("\n")}
</main>
${footer}
</body></html>`;
  fs.writeFileSync(path.join(ROOT, "work", "index.html"), hub);

  for (const v of out) {
    const t = pageTitle(v.id, v.h1), m = META[v.id] || v.about;
    if (t.length > 60 || m.length > 160) throw new Error(`title/description too long for ${v.slug}: ${t.length}/${m.length}`);
  }
  return { pages: out, hubUrl };
}

module.exports = { buildVideoPages, SLUGS };
