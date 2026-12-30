/**
 * CONTENTIFY — Agency Website (single-file React app)
 * Stack: React 18 + Tailwind CSS + lucide-react
 *
 * HOW TO CUSTOMISE
 * Everything you will want to swap (logo, videos, Instagram links, proof
 * recordings, WhatsApp number, quotes) lives in SITE_DATA below.
 * Leave a value as "" or a "[PLACEHOLDER]" string and the site shows a clean
 * placeholder frame instead of breaking.
 *
 * Video fields accept: a direct .mp4/.webm URL, a YouTube link, a Vimeo link,
 * or a Google Drive "preview" link.
 */

import React, { useEffect, useRef, useState, useCallback } from "react";
import {
  ArrowRight, ArrowUpRight, Play, X, Menu, Check, CheckCircle2, ShieldCheck,
  Instagram, Youtube, Linkedin, MessageCircle, Sparkles, Clapperboard, Box,
  Zap, Scissors, UserRound, Stethoscope, MapPin, TrendingUp, BadgeCheck,
  Search, PenTool, Wand2, Rocket, Quote, Film, Users, Mail, Phone, Gem, Globe, Smartphone, FolderOpen, Camera, Volume2, VolumeX, Plus, Pause, Maximize,
} from "lucide-react";

/* ============================================================
   SITE_DATA — drop your logo, videos and links in here
   ============================================================ */
const SITE_DATA = {
  brand: {
    name: "Contentify",
    tagline: "Authority-building content for doctors, clinics and growth-focused brands.",
    logo: "[LOGO_PLACEHOLDER]",          // e.g. "/logo.svg" — empty/placeholder renders the built-in wordmark
    logoAlt: "Contentify logo",
    email: "contentyfi@gmail.com",
    whatsappNumber: "918490802451",      // digits only with country code
    phoneDisplay: "+91 84908 02451",
    address: "207, Blue Stone, Pursottam Nagar Society, Sagwadi, Nana Varachha, Surat, Gujarat 395013",
    mapLink: "https://share.google/TFkTgWzzl6ZwJ3zA5",
    whatsappMessage: "Hi Contentify! I'd like a free strategy call.",
  },

  socials: {
    instagram: "[INSERT_CONTENTIFY_IG_LINK]",
    youtube: "[INSERT_YOUTUBE_LINK]",
    linkedin: "[INSERT_LINKEDIN_LINK]",
  },

  hero: {
    // Swap in your real showreel later (Drive, YouTube, Vimeo or .mp4 link).
    showreelVideo: "https://drive.google.com/file/d/16d3_ZOZWHyI3iEU_wWU8ou-wMxOH1qoS/view",
    showreelPoster: "covers/16d3_ZOZWHyI3iEU_wWU8ou-wMxOH1qoS.jpg",
    stats: [
      { value: "370K+", label: "Combined audience built" },
      { value: "Healthcare & D2C", label: "Specialists" },
    ],
  },

  // Healthcare case studies. `followers` is the number the counter rolls to.
  caseStudies: [
    {
      name: "Dr. Pratik Sorathiya",
      specialty: "Homeopath",
      city: "Surat",
      followers: 70000,
      timeframe: "~1 year",
      summary: "Grown from a local practice account into one of Surat's most-followed homeopathy brands.",
      services: ["Personal Branding", "Scripting", "Editing"],
      instagram: "https://www.instagram.com/sahajanand_homeopathy/",
      proofVideo: "[PROOF_VIDEO_PLACEHOLDER]",
    },
    {
      name: "Dr. Pratik Nakum",
      specialty: "Homeopath",
      city: "Rajkot",
      followers: 42000,
      timeframe: "6–7 months",
      summary: "A fast-compounding growth run built on educational reels and consistent hooks.",
      services: ["Personal Branding", "Content Strategy"],
      instagram: "https://www.instagram.com/satva_homeopathy_clinic/",
      proofVideo: "[PROOF_VIDEO_PLACEHOLDER]",
    },
    {
      name: "Dr. Shital Marvaniya",
      specialty: "Homeopath",
      city: "[CITY]",
      followers: 25000,
      timeframe: "Ongoing",
      summary: "Strategic social media handling and steady personal-brand growth.",
      services: ["Social Media Handling", "Personal Branding"],
      instagram: "https://www.instagram.com/sharda_homeopathy/",
      proofVideo: "[PROOF_VIDEO_PLACEHOLDER]",
    },
    {
      name: "Dr. Vaibhav Sojitra",
      specialty: "Doctor",
      city: "Surat",
      followers: 236000,
      timeframe: "4–5 month partnership",
      summary: "Partnered through a high-velocity growth phase on the way to 2,36,000+ followers.",
      services: ["Content Production", "Editing"],
      instagram: "https://www.instagram.com/drvaibhav_sojitra",
      proofVideo: "[PROOF_VIDEO_PLACEHOLDER]",
    },
    {
      name: "Dr. Vishal Pandya",
      specialty: "MD",
      city: "Kutch",
      followers: null, // no follower metric — testimonial & production client
      highlight: "Patient testimonials",
      timeframe: "Ongoing",
      summary: "High-trust patient testimonial editing and healthcare content production.",
      services: ["Patient Testimonials", "Video Editing"],
      instagram: "https://www.instagram.com/dr.vishalpandyamd/",
      proofVideo: "[PROOF_VIDEO_PLACEHOLDER]",
    },
  ],

  // Portfolio. Each card is a collection of Google Drive videos (files shared as
  // "Anyone with the link"). `videos[].id` is the Drive file ID — the part after
  // /file/d/ in a Drive link. The first video is the card cover.
  // `folder` (optional) adds an "Open folder in Google Drive" button.
  // ratio: "9:16" (reels) or "16:9" (films). `region` adds a small badge.
  // Each video has a `cover` image (frames grabbed from the videos, in /covers).
  // Card cover = item.cover if set, else the first video's cover, else its Drive thumbnail.
  portfolio: [
    {
      title: "Karma and Luck — Holiday & Collection Films",
      client: "Karma and Luck",
      region: "USA",
      category: "International Clients",
      ratio: "9:16",
      hook: "4K cinematic films for a US jewelry brand: holiday campaigns, Black Friday and collection launches.",
      folder: "", // client's shared drive also holds drafts, so no folder button
      videos: [
        { title: "Holiday Film (4K)", id: "1ITPSY6BfCcO1d4sA3XaVP6irDT5nwWz3", cover: "covers/1ITPSY6BfCcO1d4sA3XaVP6irDT5nwWz3.jpg", slug: "karma-and-luck-holiday-film" },
        { title: "Cinematic 30s (4K)", id: "1MGgQD0rLm5ke7Qh-V1yHBhGco2g-Xn1e", cover: "covers/1MGgQD0rLm5ke7Qh-V1yHBhGco2g-Xn1e.jpg", slug: "karma-and-luck-cinematic-30s" },
        { title: "Santa Delivers Meaning (4K)", id: "1W3LcGUgPb7hArwhFxS2hyCfaQKom1pum", cover: "covers/1W3LcGUgPb7hArwhFxS2hyCfaQKom1pum.jpg", slug: "karma-and-luck-santa-delivers-meaning" },
        { title: "Omamori — Black Friday (4K)", id: "14n09eq1zJA-0X8PnBK1paDd157yKUWly", cover: "covers/14n09eq1zJA-0X8PnBK1paDd157yKUWly.jpg", slug: "karma-and-luck-omamori-black-friday" },
        { title: "Omamori", id: "14cRJYoVnLmVlHqMGKB7euteTY7ORykLM", cover: "covers/14cRJYoVnLmVlHqMGKB7euteTY7ORykLM.jpg", slug: "karma-and-luck-omamori" },
        { title: "Jade Tree", id: "1yFG7vWSlwRLkjGM3b8tmTtJ9T0gsg3PR", cover: "covers/1yFG7vWSlwRLkjGM3b8tmTtJ9T0gsg3PR.jpg", slug: "karma-and-luck-jade-tree" },
        { title: "Kalli Collection", id: "1NXxcIONX5EBTAUKuq-4BV2jJnuv7kXIL", cover: "covers/1NXxcIONX5EBTAUKuq-4BV2jJnuv7kXIL.jpg", slug: "karma-and-luck-kalli-collection" },
        { title: "Hanukkah", id: "1A7sPUlunkk8CG08qM1yenJO6OgKZlnZR", cover: "covers/1A7sPUlunkk8CG08qM1yenJO6OgKZlnZR.jpg", slug: "karma-and-luck-hanukkah" },
      ],
    },
    {
      title: "Cinematic Jewelry Ad",
      client: "Karma and Luck",
      region: "USA",
      category: "Cinematic Jewelry",
      ratio: "9:16",
      hook: "Macro sparkle, slow light sweeps and luxury pacing that make every piece feel precious.",
      folder: "https://drive.google.com/drive/folders/1ujPDzefGYXd5Loq3d_LLxJR8sHDbiBPZ?usp=sharing",
      videos: [{ title: "Karma & Luck jewelry ad", id: "176Q-Dvs_jq2sSl0HPbgkptClAuU2FFFr", cover: "covers/176Q-Dvs_jq2sSl0HPbgkptClAuU2FFFr.jpg", slug: "karma-and-luck-cinematic-jewelry-ad" }],
    },
    {
      title: "\u201cHair Passes, Hair Stays\u201d",
      client: "Coconut hair oil",
      category: "Cinematic AI Ads",
      ratio: "16:9",
      hook: "A cinematic AI film for a coconut hair oil, built around one memorable line.",
      folder: "https://drive.google.com/drive/folders/1pdS-xPbKocGWxdNLF9qWSXZBEtmwtyen?usp=sharing",
      videos: [{ title: "Hair passes, hair stays", id: "16d3_ZOZWHyI3iEU_wWU8ou-wMxOH1qoS", cover: "covers/16d3_ZOZWHyI3iEU_wWU8ou-wMxOH1qoS.jpg", slug: "hair-passes-hair-stays-cinematic-ai-ad" }],
    },
    {
      title: "COCONEAT Motion Reels",
      client: "COCONEAT",
      category: "Motion Ads",
      ratio: "9:16",
      hook: "A series of motion reels with kinetic type and snappy product motion that land before the scroll.",
      folder: "https://drive.google.com/drive/folders/1KVVvl1BkVJObuqx1edFqi7hI1cr3n5pO?usp=sharing",
      videos: [
        { title: "Reel 7", id: "17NPsG53i69phZtbx7VUUXiXDQkQuIDXz", cover: "covers/17NPsG53i69phZtbx7VUUXiXDQkQuIDXz.jpg", slug: "coconeat-motion-reel-7" },
        { title: "COCONEAT reel", id: "1R8rOSwroo7SBti3KLG_YKkjbL9octQAN", cover: "covers/1R8rOSwroo7SBti3KLG_YKkjbL9octQAN.jpg", slug: "coconeat-drop-of-nature-motion-reel" },
        { title: "Reel 1", id: "1Mnd-rOzfA2nPvPoFyO9Iyprm0mfnR_dc", cover: "covers/1Mnd-rOzfA2nPvPoFyO9Iyprm0mfnR_dc.jpg", slug: "coconeat-motion-reel-1" },
        { title: "Reel 2", id: "1c-tD0IMtEoQ-0gzj8vl25_HrHZhTrsMX", cover: "covers/1c-tD0IMtEoQ-0gzj8vl25_HrHZhTrsMX.jpg", slug: "coconeat-motion-reel-2" },
        { title: "Reel 3", id: "1J5NmbRtQLXZ_6sKf0O7samLwAJk2x2Ne", cover: "covers/1J5NmbRtQLXZ_6sKf0O7samLwAJk2x2Ne.jpg", slug: "coconeat-motion-reel-3" },
        { title: "Reel 4", id: "1DWM0q5ufvzMIhmFhv42sx_e79gYqqveE", cover: "covers/1DWM0q5ufvzMIhmFhv42sx_e79gYqqveE.jpg", slug: "coconeat-motion-reel-4" },
        { title: "Reel 5", id: "1oGs2dGj1goLy307j9jqpzTN0X7t2A8tL", cover: "covers/1oGs2dGj1goLy307j9jqpzTN0X7t2A8tL.jpg", slug: "coconeat-motion-reel-5" },
      ],
    },
    {
      title: "Hindi AI UGC Ads",
      client: "COCONEAT · Virgin coconut oil",
      category: "AI UGC Ads",
      ratio: "9:16",
      hook: "Creator-style Hindi ads (comb tests, price comparisons, family verdicts) with real UGC feel at AI speed.",
      folder: "https://drive.google.com/drive/folders/1l33JMq0VJR_fDAOwPTNoiYA162Axzm-D?usp=sharing",
      videos: [
        { title: "₹220 vs ₹700", id: "15QIjCBPdBjTuj4pNrit4CHIrs9Z58rVr", cover: "covers/15QIjCBPdBjTuj4pNrit4CHIrs9Z58rVr.jpg", slug: "coconeat-hindi-ugc-220-vs-700" },
        { title: "जम गया मतलब असली", id: "15A3vt6KcwbCXZqw21QscMSBsLPJbCcrQ", cover: "covers/15A3vt6KcwbCXZqw21QscMSBsLPJbCcrQ.jpg", slug: "coconeat-hindi-ugc-jam-gaya-matlab-asli" },
        { title: "कंघी टेस्ट", id: "191NmxKnu7M_f207FZ3luXIQDGKl9dufu", cover: "covers/191NmxKnu7M_f207FZ3luXIQDGKl9dufu.jpg", slug: "coconeat-hindi-ugc-comb-test" },
        { title: "हॉस्टल के बाल", id: "1IM3wL40b_95ItfLeKW4xGvy31ivYvLgu", cover: "covers/1IM3wL40b_95ItfLeKW4xGvy31ivYvLgu.jpg", slug: "coconeat-hindi-ugc-hostel-ke-baal" },
        { title: "मम्मी का वर्डिक्ट", id: "1hoHj-dpAdj0t0dSrpmuM47CN1OZ4NYdB", cover: "covers/1hoHj-dpAdj0t0dSrpmuM47CN1OZ4NYdB.jpg", slug: "coconeat-hindi-ugc-mummy-ka-verdict" },
        { title: "भाई लोग, ये सुनो", id: "1McRHHbcrWs_Uuw48OXUFyf7tGeZNsEAm", cover: "covers/1McRHHbcrWs_Uuw48OXUFyf7tGeZNsEAm.jpg", slug: "coconeat-hindi-ugc-bhai-log-ye-suno" },
        { title: "बेबी की मालिश", id: "142aTMhL-wB8AoK3ilkz_imQqRycfB7zw", cover: "covers/142aTMhL-wB8AoK3ilkz_imQqRycfB7zw.jpg", slug: "coconeat-hindi-ugc-baby-ki-malish" },
      ],
    },
    {
      title: "Doctor Personal Branding Reels",
      client: "Healthcare clients",
      category: "Personal Branding",
      ratio: "9:16",
      hook: "Face-to-camera educational reels that build trust and bring in patient enquiries.",
      folder: "[PERSONAL_BRANDING_FOLDER_LINK]",
      videos: [],
    },
    {
      title: "Patient Testimonial Films",
      client: "Clinics in Gujarat",
      category: "Patient Testimonials",
      ratio: "9:16",
      hook: "Real patient stories, edited for trust and clarity, not hype.",
      folder: "https://drive.google.com/drive/folders/1BMUHfdwnID9Y8OYHNf5wWmn3mZW0iU7Y",
      videos: [
        { title: "Hair fall · Dr. Kaushik Savaliya", id: "1m-g4WAqTCcyMKKn6Gj7akM_Nx2ENpVoT", cover: "covers/1m-g4WAqTCcyMKKn6Gj7akM_Nx2ENpVoT.jpg", slug: "hair-fall-patient-testimonial-dr-kaushik-savaliya" },
        { title: "Patient story · Dr. Vishal Pandya", id: "1ORNfeKcmYoOgCeUBnR-JepoSB3J7PlKu", cover: "covers/1ORNfeKcmYoOgCeUBnR-JepoSB3J7PlKu.jpg", slug: "patient-story-dr-vishal-pandya" },
        { title: "SATVA Homeopathic patients", id: "1FJVkGclOqVQjZ19Plsgh_oBz17YWPyqF", cover: "covers/1FJVkGclOqVQjZ19Plsgh_oBz17YWPyqF.jpg", slug: "satva-homeopathic-patient-testimonials" },
        { title: "6 months of ringworm (ધાધર)", id: "1KudJrLLbh3zMVTvkTqNwq5918g1YkdS9", cover: "covers/1KudJrLLbh3zMVTvkTqNwq5918g1YkdS9.jpg", slug: "ringworm-patient-testimonial" },
        { title: "KAPIRA hair tincture", id: "13XvZjSxah_0tppGPoK-ZucL0GVrnXniB", cover: "covers/13XvZjSxah_0tppGPoK-ZucL0GVrnXniB.jpg", slug: "kapira-hair-tincture-patient-testimonial" },
        { title: "Pregnancy, X & Y explained", id: "1N9Ts-U5SUu7peYWfSJIQ_wp2rrd_LO0d", cover: "covers/1N9Ts-U5SUu7peYWfSJIQ_wp2rrd_LO0d.jpg", slug: "pregnancy-x-and-y-explained" },
      ],
    },
  ],

  // FAQ: shown on the page and sent to search engines as FAQPage data.
  // Keep every answer true; no prices or guarantees unless you offer them.
  faq: [
    { q: "What does Contentify do?",
      a: "Contentify is a content studio for doctors, clinics and brands. We plan, script and edit personal branding reels, patient testimonial videos, cinematic AI ads and AI UGC ads, built to turn views into enquiries." },
    { q: "Where is Contentify based?",
      a: "Our studio is at 207, Blue Stone, Pursottam Nagar Society, Sagwadi, Nana Varachha, Surat, Gujarat 395013. We work with doctors and clinics across Gujarat and India, and with brands in the USA." },
    { q: "Do you work with doctors and clinics?",
      a: "Yes, healthcare is our main focus. We have grown Instagram audiences for homeopathy and Ayurveda practices. For example, one clinic went from 550 to 55K followers in 3 months, and we edit patient testimonial films for clinics." },
    { q: "What are cinematic AI ads?",
      a: "You send a simple product photo and we turn it into a ready-to-post video ad with AI visuals, motion, music and editing, so you get a premium ad without a photoshoot or film crew. See the Before and After example on this page." },
    { q: "How do I start a project?",
      a: "Book a free 30-minute strategy call through the form on this page, message us on WhatsApp at +91 84908 02451, or email contentyfi@gmail.com. We reply within 24 hours." },
  ],

  // Before → After showcase (the section right under the hero).
  // Add more pairs and tabs appear automatically.
  beforeAfter: [
    {
      label: "Jewelry ad",
      client: "Karma and Luck (USA)",
      service: "AI Ads",
      before: "media/owl-before.jpg",
      beforeAlt: "Plain product photo of a gold owl necklace",
      beforeCaption: "Plain product photo",
      after: "media/owl-after.mp4",
      afterPoster: "media/owl-after-poster.jpg",
      afterTag: "Cinematic AI ad",
      afterCaption: "30-second cinematic AI ad",
    },
  ],

  // Doctor video testimonials. ratio "9:16" shows a featured vertical layout.
  // Entries whose `video` is still a [PLACEHOLDER] are hidden once a real one exists.
  doctorTestimonials: [
    {
      name: "Dr. Pratik Sorathiya & Dr. Pratik Nakum",
      title: "Homeopaths · Surat & Rajkot",
      video: "https://drive.google.com/file/d/1nDTY7XFqDStjC9x2hCwKF77BT70EVeKC/view?usp=sharing", // plays from Google Drive
      poster: "covers/doctor-testimonial.jpg",
      page: "doctor-testimonial-550-to-55k-followers", // its watch page at /work/<page>/
      ratio: "9:16",
      language: "Gujarati, with on-screen captions",
      headline: "From 550 to 55K followers in 3 months.",
      quote: "", // add an exact line from the video here if you want a pull quote
      doctors: [
        { name: "Dr. Pratik Sorathiya", clinic: "Sahajanand Homeopathic · Mota Varachha, Surat", result: "550 → 55K followers in 3 months" },
        { name: "Dr. Pratik Nakum", clinic: "Homeopathic clinic · Rajkot", result: "25–30K followers in 2–3 months" },
      ],
      takeaways: ["Clear guidelines and content tips", "Hands-on support at every step", "Content that reaches patients across the city"],
    },
    {
      name: "[DOCTOR_NAME_2]",
      title: "[SPECIALTY, CITY]",
      video: "[DOCTOR_TESTIMONIAL_VIDEO_2]",
      poster: "",
      quote: "[ADD THE DOCTOR'S KEY TAKEAWAY QUOTE FROM THE VIDEO]",
    },
  ],

  // Optional: POST form submissions as JSON to this URL (Formspree, Zapier, Make, your API…)
  formEndpoint: "",
};

/* ============================================================
   Helpers
   ============================================================ */
const isPlaceholder = (v) => !v || /^\[.*\]$/.test(String(v).trim());

const waLink = (text) => {
  const n = SITE_DATA.brand.whatsappNumber;
  const msg = encodeURIComponent(text || SITE_DATA.brand.whatsappMessage);
  return isPlaceholder(n) ? `https://wa.me/?text=${msg}` : `https://wa.me/${n}?text=${msg}`;
};

const driveId = (url) => (String(url || "").match(/drive\.google\.com\/file\/d\/([\w-]+)/) || [])[1] || null;
/* Every Drive video also lives on this site as a 1080p MP4 (videos/<Drive id>.mp4),
   so it plays in the site's own player instead of Drive's. */
const localVideo = (id) => `videos/${id}.mp4`;

const toEmbed = (url) => {
  if (isPlaceholder(url)) return null;
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{6,})/);
  if (yt) return { type: "iframe", src: `https://www.youtube.com/embed/${yt[1]}?autoplay=1&rel=0` };
  const vm = url.match(/vimeo\.com\/(\d+)/);
  if (vm) return { type: "iframe", src: `https://player.vimeo.com/video/${vm[1]}?autoplay=1` };
  const did = driveId(url);
  if (did) return { type: "video", src: localVideo(did), fallback: `https://drive.google.com/file/d/${did}/view` };
  return { type: "video", src: url };
};

const driveFolderId = (url) => (!isPlaceholder(url) && (String(url).match(/folders\/([\w-]+)/) || [])[1]) || null;

const driveThumb = (id) => `https://drive.google.com/thumbnail?id=${id}&sz=w800`;
const drivePreview = (id) => `https://drive.google.com/file/d/${id}/preview`;

const fmt = (n) => (n >= 1000 ? `${Math.round(n / 1000).toLocaleString("en-IN")}K` : String(n));

const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

/* Reveal-on-scroll: fade + upward glide */
function useInView(options = { threshold: 0.15 }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) { setInView(true); return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); io.disconnect(); }
    }, options);
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, inView];
}

function Reveal({ children, delay = 0, className = "", as: Tag = "div" }) {
  const [ref, inView] = useInView();
  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`cf-reveal ${inView ? "cf-in" : ""} ${className}`}
    >
      {children}
    </Tag>
  );
}

/* Rolling number counter */
function Counter({ to, duration = 1800, suffix = "+", indian = true }) {
  const [ref, inView] = useInView({ threshold: 0.4 });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { setVal(to); return; }
    let raf; const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 4);
      setVal(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);
  return (
    <span ref={ref} className="tabular-nums">
      {val.toLocaleString(indian ? "en-IN" : "en-US")}{suffix}
    </span>
  );
}

/* Magnetic CTA button */
function Magnetic({ children, className = "", onClick, href, type, strength = 0.25, ...rest }) {
  const ref = useRef(null);
  const move = (e) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * strength;
    const y = (e.clientY - r.top - r.height / 2) * strength;
    el.style.transform = `translate(${x}px, ${y}px)`;
  };
  const leave = () => { if (ref.current) ref.current.style.transform = "translate(0,0)"; };
  const props = {
    ref, onMouseMove: move, onMouseLeave: leave, onClick,
    className: `cf-magnetic inline-flex items-center justify-center gap-2 ${className}`, ...rest,
  };
  return href
    ? <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" {...props}>{children}</a>
    : <button type={type || "button"} {...props}>{children}</button>;
}

const btnPrimary =
  "rounded-full bg-[#FF5500] px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_8px_24px_-8px_rgba(255,85,0,0.6)] hover:bg-[#FF6B1A] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF5500]/30";
const btnOutline =
  "rounded-full border border-[#EAEAEA] bg-white px-6 py-3.5 text-[15px] font-semibold text-[#0F0F10] hover:border-[#0F0F10] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FF5500]/30";

/* ============================================================
   Logo — renders SITE_DATA.brand.logo, or the built-in wordmark
   ============================================================ */
function Logo({ className = "h-8" }) {
  const { logo, logoAlt, name } = SITE_DATA.brand;
  if (!isPlaceholder(logo)) return <img src={logo} alt={logoAlt} className={`${className} w-auto`} />;
  // Built-in wordmark: flame inside the "o" — swap via SITE_DATA.brand.logo
  return (
    <span className="inline-flex items-end font-extrabold tracking-[-0.04em] text-[#0F0F10] text-[26px] leading-none" aria-label={name} data-slot="[LOGO_PLACEHOLDER]">
      c
      <svg viewBox="0 0 40 56" className="mx-[1px] h-[1.25em] w-[0.62em] -mb-[0.06em]" aria-hidden>
        <defs>
          <linearGradient id="cf-flame" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFB020" />
            <stop offset="1" stopColor="#FF4A1C" />
          </linearGradient>
        </defs>
        <path fill="url(#cf-flame)" d="M24 2c3 9 12 13 12 26 0 4-1 7-2 9a16 16 0 1 1-28-8c1 4 3 6 6 7-2-8 3-15 9-19-2 5 0 10 4 12 1-9-2-17-1-27zM20 34a8 8 0 1 0 0 16 8 8 0 0 0 0-16z" fillRule="evenodd" />
      </svg>
      ntentify
    </span>
  );
}

/* ============================================================
   Modal (video / proof)
   ============================================================ */
function Modal({ open, onClose, children, label }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto overscroll-contain cf-fade" role="dialog" aria-modal="true" aria-label={label}>
      <div className="fixed inset-0 bg-[#0F0F10]/70 backdrop-blur-sm" onClick={onClose} />
      <button onClick={onClose} aria-label="Close" className="fixed right-3 top-3 z-[110] flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#0F0F10] shadow-lg transition-colors hover:bg-[#FF5500] hover:text-white sm:right-5 sm:top-5">
        <X size={18} />
      </button>
      <div className="pointer-events-none relative flex min-h-full items-center justify-center px-3 pb-4 pt-[68px] sm:p-4 sm:pt-20">
        <div className="pointer-events-auto relative w-full max-w-4xl cf-pop">
          {children}
        </div>
      </div>
    </div>
  );
}


/* Site video player: no controls over the picture. Tap the video to pause or play;
   a slim bar along the bottom edge shows progress, sound and full screen,
   and fades away while the video plays. */
const fmtTime = (t) => { t = Math.max(0, Math.floor(t || 0)); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`; };

function SitePlayer({ src, poster, title = "Video", fallback, fit = "contain", className = "" }) {
  const box = useRef(null);
  const vid = useRef(null);
  const hideT = useRef(0);
  const [paused, setPaused] = useState(true);
  const [muted, setMuted] = useState(false);
  const [bar, setBar] = useState(true);
  const [t, setT] = useState(0);
  const [dur, setDur] = useState(0);
  const [busy, setBusy] = useState(true);
  const [failed, setFailed] = useState(false);

  const showBar = useCallback(() => {
    setBar(true);
    clearTimeout(hideT.current);
    hideT.current = setTimeout(() => { if (vid.current && !vid.current.paused) setBar(false); }, 2200);
  }, []);
  useEffect(() => {
    const v = vid.current; if (!v) return;
    setFailed(false); setBusy(true); setT(0);
    const p = v.play(); if (p && p.catch) p.catch(() => { v.muted = true; setMuted(true); v.play().catch(() => setPaused(true)); });
    return () => clearTimeout(hideT.current);
  }, [src]);

  const toggle = () => { const v = vid.current; if (!v) return; v.paused ? v.play().catch(() => {}) : v.pause(); showBar(); };
  const seek = (e) => { const v = vid.current; if (!v || !dur) return; v.currentTime = (Number(e.target.value) / 1000) * dur; setT(v.currentTime); showBar(); };
  const toggleMute = (e) => { e.stopPropagation(); const v = vid.current; if (!v) return; v.muted = !v.muted; setMuted(v.muted); showBar(); };
  const full = (e) => {
    e.stopPropagation(); const v = vid.current, b = box.current;
    if (document.fullscreenElement) return document.exitFullscreen();
    if (b && b.requestFullscreen) b.requestFullscreen().catch(() => v && v.webkitEnterFullscreen && v.webkitEnterFullscreen());
    else if (v && v.webkitEnterFullscreen) v.webkitEnterFullscreen();
  };

  return (
    <div ref={box} className={`group/sp relative h-full w-full select-none overflow-hidden bg-black ${className}`} onMouseMove={showBar}>
      <video
        ref={vid} src={src} poster={poster || undefined} playsInline autoPlay preload="auto" title={title}
        className={`h-full w-full ${fit === "cover" ? "object-cover" : "object-contain"}`}
        onClick={toggle}
        onPlay={() => { setPaused(false); showBar(); }}
        onPause={() => { setPaused(true); setBar(true); clearTimeout(hideT.current); }}
        onWaiting={() => setBusy(true)} onPlaying={() => setBusy(false)} onCanPlay={() => setBusy(false)}
        onLoadedMetadata={(e) => setDur(e.currentTarget.duration || 0)}
        onTimeUpdate={(e) => setT(e.currentTarget.currentTime)}
        onEnded={() => { setPaused(true); setBar(true); }}
        onError={() => { setFailed(true); setBusy(false); }}
      />
      {busy && !failed && <span className="pointer-events-none absolute right-3 top-3 h-5 w-5 animate-spin rounded-full border-2 border-white/25 border-t-[#FF5500]" aria-hidden />}
      {failed && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/80 p-6 text-center">
          <p className="text-[14px] font-semibold text-white">This video could not load.</p>
          {fallback && <a href={fallback} target="_blank" rel="noreferrer" className="text-[13px] text-[#FF8A4C] underline">Watch on Google Drive</a>}
        </div>
      )}
      <div className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-3 pb-2.5 pt-8 transition-opacity duration-300 ${bar || paused ? "opacity-100" : "pointer-events-none opacity-0"}`}>
        <input
          type="range" min="0" max="1000" step="1" value={dur ? Math.round((t / dur) * 1000) : 0} onChange={seek} onInput={seek}
          aria-label="Seek" className="cf-range block w-full" style={{ "--p": `${dur ? (t / dur) * 100 : 0}%` }}
        />
        <div className="mt-1 flex items-center gap-1 text-white">
          <button onClick={(e) => { e.stopPropagation(); toggle(); }} aria-label={paused ? "Play" : "Pause"} className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-white/15">
            {paused ? <Play size={18} fill="currentColor" /> : <Pause size={18} fill="currentColor" />}
          </button>
          <span className="text-[12px] tabular-nums text-white/85">{fmtTime(t)} / {fmtTime(dur)}</span>
          <span className="flex-1" />
          <button onClick={toggleMute} aria-label={muted ? "Unmute" : "Mute"} className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-white/15">
            {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
          <button onClick={full} aria-label="Full screen" className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-white/15"><Maximize size={17} /></button>
        </div>
      </div>
    </div>
  );
}

function VideoFrame({ url, ratio = "16:9", poster, slot }) {
  const embed = toEmbed(url);
  const aspect = ratio === "9:16" ? "aspect-[9/16] max-h-[80vh] mx-auto" : "aspect-video";
  return (
    <div className={`${aspect} w-full overflow-hidden rounded-2xl bg-[#0F0F10]`}>
      {!embed && (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FF5500]/15 text-[#FF6B1A]"><Film size={24} /></div>
          <p className="text-sm font-semibold text-white">Video slot ready</p>
          <code className="rounded-md bg-white/10 px-2 py-1 text-xs text-white/70">{slot || url || "[VIDEO_URL_PLACEHOLDER]"}</code>
          <p className="max-w-xs text-xs text-white/50">Add the URL in SITE_DATA to play it here.</p>
        </div>
      )}
      {embed?.type === "iframe" && (
        <iframe src={embed.src} title="Video" className="h-full w-full" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
      )}
      {embed?.type === "video" && (
        <SitePlayer src={embed.src} poster={poster} fallback={embed.fallback} />
      )}
    </div>
  );
}

/* ============================================================
   Shared section header
   ============================================================ */
function SectionHead({ kicker, title, sub, center = false }) {
  return (
    <Reveal className={`mb-12 md:mb-16 ${center ? "mx-auto text-center" : ""} max-w-2xl`}>
      <span className="inline-flex items-center gap-2 rounded-full border border-[#EAEAEA] bg-white px-3 py-1 text-[13px] font-medium text-[#52525B]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#FF5500]" /> {kicker}
      </span>
      <h2 className="mt-5 text-[34px] md:text-[48px] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#0F0F10]">{title}</h2>
      {sub && <p className="mt-5 text-[17px] leading-relaxed text-[#52525B]">{sub}</p>}
    </Reveal>
  );
}

/* ============================================================
   1. Navbar
   ============================================================ */
const NAV = [
  { id: "services", label: "Services" },
  { id: "results", label: "Client Results" },
  { id: "work", label: "AI Ads" },
  { id: "testimonials", label: "Testimonials" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      let cur = "";
      NAV.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 140) cur = id;
      });
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const go = (id) => { setOpen(false); scrollToId(id); };

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "py-3" : "py-5"}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <nav className={`flex items-center justify-between rounded-full border px-4 py-2.5 sm:px-5 transition-all duration-300 ${scrolled ? "border-[#EAEAEA] bg-white/70 shadow-[0_8px_30px_-12px_rgba(15,15,16,0.12)] backdrop-blur-xl" : "border-transparent bg-transparent"}`}>
          <a href="/" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }} aria-label="Contentify home" className="flex min-h-[44px] items-center"><Logo /></a>
          <ul className="hidden items-center gap-1 md:flex">
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={(e) => { e.preventDefault(); go(n.id); }} className={`relative inline-block rounded-full px-4 py-2 text-[14px] font-medium transition-colors ${active === n.id ? "text-[#0F0F10]" : "text-[#52525B] hover:text-[#0F0F10]"}`}>
                  {n.label}
                  <span className={`absolute left-1/2 -bottom-0.5 h-1 w-1 -translate-x-1/2 rounded-full bg-[#FF5500] transition-opacity ${active === n.id ? "opacity-100" : "opacity-0"}`} />
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <Magnetic onClick={() => go("contact")} className={`${btnPrimary} hidden sm:inline-flex !py-2.5 !px-5 !text-[14px]`}>
              Book a Free Strategy Call <ArrowRight size={16} />
            </Magnetic>
            <button onClick={() => setOpen(!open)} className="flex h-10 w-10 items-center justify-center rounded-full border border-[#EAEAEA] bg-white md:hidden" aria-label="Menu" aria-expanded={open}>
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${open ? "max-h-96 opacity-100 mt-2" : "max-h-0 opacity-0"}`}>
          <div className="rounded-3xl border border-[#EAEAEA] bg-white/90 p-3 backdrop-blur-xl">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} onClick={(e) => { e.preventDefault(); go(n.id); }} className="flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-[15px] font-medium text-[#0F0F10] hover:bg-[#FAFAFA]">
                {n.label} <ArrowUpRight size={16} className="text-[#FF5500]" />
              </a>
            ))}
            <button onClick={() => go("contact")} className={`${btnPrimary} mt-2 w-full`}>Book a Free Strategy Call</button>
          </div>
        </div>
      </div>
    </header>
  );
}

/* ============================================================
   2. Hero
   ============================================================ */
function Hero({ onPlay }) {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,85,0,0.12),transparent)]" />
      <div className="pointer-events-none absolute inset-0 cf-grid" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FFD9C4] bg-[#FFF4EE] px-4 py-1.5 text-[13px] font-semibold text-[#E04A00]">
              <Stethoscope size={14} /> Trusted by Leading Doctors & Growing Brands
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-7 text-[42px] sm:text-[58px] md:text-[76px] font-extrabold leading-[1.02] tracking-[-0.045em] text-[#0F0F10]">
              Your expertise deserves an audience that{" "}
              <span className="relative whitespace-nowrap">
                <span className="relative z-10">books.</span>
                <svg className="absolute -bottom-2 left-0 z-0 w-full" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden>
                  <path d="M2 9 C 50 2, 150 2, 198 8" stroke="#FF5500" strokeWidth="4" fill="none" strokeLinecap="round" className="cf-draw" />
                </svg>
              </span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mx-auto mt-7 max-w-2xl text-[17px] md:text-[19px] leading-relaxed text-[#52525B]">
              Contentify turns doctors, clinics and brands into category authorities — with face-led personal branding,
              scroll-stopping AI ads and high-retention editing that converts views into inbound leads.
            </p>
          </Reveal>
          <Reveal delay={240} className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Magnetic onClick={() => scrollToId("contact")} className={`${btnPrimary} w-full sm:w-auto`}>
              Get Your Custom Growth Plan <ArrowRight size={18} />
            </Magnetic>
            <Magnetic onClick={onPlay} className={`${btnOutline} w-full sm:w-auto`}>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FF5500] text-white"><Play size={11} fill="currentColor" /></span>
              Watch Showreel
            </Magnetic>
          </Reveal>
        </div>

      </div>
    </section>
  );
}

/* Marquee strip */
const MARQUEE = [
  { icon: UserRound, t: "Personal Branding" }, { icon: Clapperboard, t: "Cinematic AI Ads" },
  { icon: Gem, t: "Cinematic Jewelry Ads" }, { icon: Box, t: "Product-Focused AI Ads" }, { icon: Zap, t: "Dynamic Motion Ads" },
  { icon: Smartphone, t: "AI UGC Ads" }, { icon: Globe, t: "International Brands · USA" },
  { icon: Scissors, t: "High-Retention Editing" }, { icon: Stethoscope, t: "Patient Testimonials" },
  { icon: Sparkles, t: "Hook Strategy" }, { icon: TrendingUp, t: "Inbound Lead Growth" },
];
function Marquee() {
  const row = [...MARQUEE, ...MARQUEE];
  return (
    <div className="relative border-y border-[#EAEAEA] bg-[#FAFAFA] py-5 overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#FAFAFA] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#FAFAFA] to-transparent" />
      <div className="cf-marquee flex w-max gap-10">
        {row.map(({ icon: I, t }, i) => (
          <span key={i} className="flex items-center gap-2.5 whitespace-nowrap text-[15px] font-semibold text-[#0F0F10]">
            <I size={18} className="text-[#FF5500]" /> {t}
            <span className="ml-10 text-[#D4D4D8]">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   Before → After: what we do, in one glance
   ============================================================ */
function Blob({ className = "", d }) {
  return (
    <svg viewBox="0 0 200 200" className={`pointer-events-none absolute ${className}`} aria-hidden>
      <path fill="#FF8A1F" d={d} />
    </svg>
  );
}

function BeforeAfter() {
  const pairs = SITE_DATA.beforeAfter;
  const [idx, setIdx] = useState(0);
  const [muted, setMuted] = useState(true);
  const vid = useRef(null);
  const [stageRef, inView] = useInView({ threshold: 0.3 });
  const pair = pairs[idx];

  useEffect(() => {
    const v = vid.current; if (!v) return;
    if (inView) v.play?.().catch(() => {}); else v.pause?.();
  }, [inView, idx]);

  const toggleSound = () => {
    const v = vid.current; if (!v) return;
    v.muted = !v.muted; setMuted(v.muted);
    if (!v.muted) { v.currentTime = 0; v.play?.().catch(() => {}); }
  };
  const order = () => { window.dispatchEvent(new CustomEvent("cf:service", { detail: pair.service || "AI Ads" })); scrollToId("contact"); };

  const steps = [
    { icon: Camera, t: "You send a simple product photo", d: "Even a plain phone or catalogue shot works." },
    { icon: Wand2, t: "We script, create and edit the ad", d: "Hook, story, AI visuals, motion and sound." },
    { icon: Rocket, t: "You get a ready-to-post ad", d: "Vertical and square, ready for Reels and paid social." },
  ];

  return (
    <section id="before-after" className="relative overflow-hidden bg-white py-16 md:py-32">
      <Blob className="-left-16 -top-16 w-56 md:w-72" d="M45,-58C58,-48,68,-33,72,-16C76,1,74,20,64,34C54,48,36,58,17,64C-2,70,-23,72,-40,63C-57,54,-70,34,-73,13C-76,-8,-69,-29,-56,-44C-43,-59,-22,-68,-3,-64C16,-60,32,-68,45,-58Z" />
      <Blob className="hidden md:block -bottom-36 -right-28 w-64 md:w-80" d="M41,-52C53,-41,62,-27,67,-10C72,7,73,27,63,41C53,55,32,63,11,67C-10,71,-31,71,-46,60C-61,49,-70,27,-71,6C-72,-15,-65,-36,-51,-48C-37,-60,-18,-63,-1,-62C16,-61,29,-63,41,-52Z" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-10">
        {/* Copy */}
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#EAEAEA] bg-white px-3 py-1 text-[13px] font-medium text-[#52525B]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5500]" /> Before → After
            </span>
            <h2 className="mt-5 text-[34px] md:text-[50px] font-extrabold leading-[1.04] tracking-[-0.035em] text-[#0F0F10]">
              You send a product photo. <span className="text-[#FF5500]">We send back an ad that sells.</span>
            </h2>
            <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-[#52525B]">
              This is what we do. A plain photo of a necklace became a cinematic AI ad for {pair.client}, with no photoshoot, studio or film crew.
            </p>
          </Reveal>

          <ol className="mt-9 space-y-3">
            {steps.map(({ icon: I, t, d }, i) => (
              <Reveal key={t} delay={i * 90} as="li">
                <div className="flex items-start gap-4 rounded-2xl border border-[#EAEAEA] bg-white p-4 transition-colors hover:border-[#FF5500]/40">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF4EE] text-[#FF5500]"><I size={20} /></div>
                  <div>
                    <p className="text-[15.5px] font-bold text-[#0F0F10]"><span className="text-[#FF5500]">{i + 1}.</span> {t}</p>
                    <p className="mt-0.5 text-[14px] text-[#52525B]">{d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>

          <Reveal delay={300} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Magnetic onClick={order} className={`${btnPrimary} w-full sm:w-auto`}>
              Turn My Product Into an Ad <ArrowRight size={18} />
            </Magnetic>
            <Magnetic onClick={() => scrollToId("work")} className={`${btnOutline} w-full sm:w-auto`}>See More AI Ads</Magnetic>
          </Reveal>
          <p className="mt-3 text-[13px] text-[#A1A1AA]">Free strategy call · First draft in days, not weeks</p>
        </div>

        {/* Stage: small Before card + big After card */}
        <div ref={stageRef} className="relative mx-auto w-full max-w-[560px]">
          {pairs.length > 1 && (
            <div className="mb-6 flex justify-center gap-2">
              {pairs.map((p, i) => (
                <button key={p.label} onClick={() => setIdx(i)} className={`rounded-full px-4 py-2 text-[13px] font-semibold transition-all ${i === idx ? "bg-[#FF5500] text-white" : "border border-[#EAEAEA] bg-white text-[#52525B] hover:text-[#0F0F10]"}`}>{p.label}</button>
              ))}
            </div>
          )}
          <div className="relative flex items-center justify-center" style={{ minHeight: "clamp(480px, 64vw, 640px)" }}>
            {/* Before */}
            <div className={`absolute left-0 top-1/2 z-10 w-[33%] -translate-y-[30%] transition-all duration-1000 ${inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}>
              <p className="mb-2 flex items-center gap-1.5 text-[14px] md:text-[16px] font-bold text-[#0F0F10]"><span className="h-2 w-2 rounded-full bg-[#FF8A1F]" /> Before</p>
              <div className="overflow-hidden rounded-[18px] border border-[#EAEAEA] bg-[#F7F3EE] shadow-[0_24px_50px_-24px_rgba(15,15,16,0.35)] -rotate-3">
                <img src={pair.before} alt={pair.beforeAlt} decoding="async" width="600" height="1067" className="aspect-[9/16] w-full object-cover" />
              </div>
              <p className="mt-3 text-center text-[12px] md:text-[13px] font-medium text-[#52525B]">{pair.beforeCaption}</p>
            </div>

            {/* Arrow */}
            <svg viewBox="0 0 120 60" className={`absolute left-[6%] top-[10%] z-20 w-[26%] transition-opacity duration-700 delay-500 ${inView ? "opacity-100" : "opacity-0"}`} aria-hidden>
              <path d="M6 48 C 30 6, 80 4, 108 26" stroke="#FF5500" strokeWidth="4" fill="none" strokeLinecap="round" className={inView ? "cf-draw" : ""} />
              <path d="M96 14 L110 27 L92 32" stroke="#FF5500" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>

            {/* After */}
            <div className={`relative ml-[37%] w-[63%] transition-all duration-1000 delay-200 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
              <p className="mb-2 flex items-center gap-2 text-[22px] md:text-[30px] font-extrabold tracking-[-0.02em] text-[#0F0F10]"><span className="h-2.5 w-2.5 rounded-full bg-[#FF5500]" /> After</p>
              <div className="relative overflow-hidden rounded-[24px] bg-[#0F0F10] shadow-[0_40px_80px_-30px_rgba(15,15,16,0.55)] ring-1 ring-black/5">
                <video key={pair.after} ref={vid} src={pair.after} poster={pair.afterPoster} muted loop playsInline preload="none" className="aspect-[9/16] w-full object-cover" />
                <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-black/40 px-2.5 py-1 text-[12px] font-semibold text-white backdrop-blur-md"><span className="h-1.5 w-1.5 rounded-full bg-[#FF5500] cf-blink" /> {pair.afterTag}</span>
                <button onClick={toggleSound} aria-label={muted ? "Turn sound on" : "Turn sound off"} className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#0F0F10] shadow-lg transition-colors hover:bg-[#FF5500] hover:text-white">
                  {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
                </button>
              </div>
              <p className="mt-3 text-center text-[12px] md:text-[13px] font-medium text-[#52525B]">{pair.afterCaption}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   Showreel (sits under the doctor results)
   ============================================================ */
function Showreel({ onPlay }) {
  const { stats, showreelPoster } = SITE_DATA.hero;
  return (
    <section id="showreel" className="bg-white py-14 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHead center kicker="Showreel" title="See the work in motion." sub="A quick look at the ads and edits behind these results." />
        {/* Hero showreel container */}
        <Reveal delay={100} className="relative mx-auto max-w-5xl">
          <div className="rounded-[28px] border border-[#EAEAEA] bg-white p-2 shadow-[0_40px_80px_-40px_rgba(15,15,16,0.25)]">
            <button onClick={onPlay} className="group relative block aspect-video w-full overflow-hidden rounded-[22px] bg-[#0F0F10]" aria-label="Play showreel" data-slot="[HERO_SHOWREEL_VIDEO_PLACEHOLDER]">
              {showreelPoster
                ? <img src={showreelPoster} alt="Showreel cover" loading="lazy" decoding="async" width="900" height="506" className="h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105" />
                : <div className="absolute inset-0 cf-reel-bg" />}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-white text-[#FF5500] transition-transform duration-300 group-hover:scale-110">
                  <span className="absolute inset-0 rounded-full bg-white/60 cf-ping" />
                  <Play size={28} fill="currentColor" className="relative ml-1" />
                </span>
              </div>
              <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[12px] font-medium text-white backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF5500] cf-blink" /> Showreel 2026
              </div>
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-left">
                <p className="text-[13px] text-white/70">Personal branding · AI ads · Testimonials</p>
              </div>
            </button>
          </div>
          {/* Floating stat pills */}
          <div className="cf-float absolute -left-2 sm:-left-8 top-10 hidden sm:flex items-center gap-3 rounded-2xl border border-[#EAEAEA] bg-white/90 px-4 py-3 shadow-xl backdrop-blur-md">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF4EE] text-[#FF5500]"><TrendingUp size={18} /></div>
            <div className="text-left">
              <p className="text-[18px] font-extrabold leading-none text-[#0F0F10]">{stats[0].value}</p>
              <p className="mt-1 text-[12px] text-[#52525B]">{stats[0].label}</p>
            </div>
          </div>
          <div className="cf-float-2 absolute -right-2 sm:-right-8 bottom-12 hidden sm:flex items-center gap-3 rounded-2xl border border-[#EAEAEA] bg-white/90 px-4 py-3 shadow-xl backdrop-blur-md">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF4EE] text-[#FF5500]"><Stethoscope size={18} /></div>
            <div className="text-left">
              <p className="text-[15px] font-bold leading-none text-[#0F0F10]">{stats[1].value}</p>
              <p className="mt-1 text-[12px] text-[#52525B]">{stats[1].label}</p>
            </div>
          </div>
          {/* Mobile stat row */}
          <div className="mt-4 grid grid-cols-2 gap-3 sm:hidden">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-[#EAEAEA] bg-white px-4 py-3">
                <p className="text-[16px] font-extrabold text-[#0F0F10]">{s.value}</p>
                <p className="text-[12px] text-[#52525B]">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============================================================
   3. Services bento
   ============================================================ */
function ServiceCard({ className = "", icon: Icon, tag, title, desc, bullets, children, service }) {
  return (
    <div className={`cf-card group relative flex flex-col overflow-hidden rounded-[28px] border border-[#EAEAEA] bg-white p-7 md:p-9 ${className}`}>
      <div className="flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF4EE] text-[#FF5500] transition-colors duration-300 group-hover:bg-[#FF5500] group-hover:text-white">
          <Icon size={22} />
        </div>
        <span className="rounded-full border border-[#EAEAEA] px-3 py-1 text-[12px] font-medium text-[#52525B]">{tag}</span>
      </div>
      <h3 className="mt-7 text-[24px] md:text-[28px] font-extrabold leading-tight tracking-[-0.02em] text-[#0F0F10]">{title}</h3>
      <p className="mt-3 text-[15.5px] leading-relaxed text-[#52525B]">{desc}</p>
      {children}
      <ul className="mt-6 space-y-2.5">
        {bullets.map((b) => (
          <li key={b} className="flex items-start gap-2.5 text-[14.5px] text-[#0F0F10]">
            <Check size={16} className="mt-0.5 shrink-0 text-[#FF5500]" /> {b}
          </li>
        ))}
      </ul>
      <button onClick={() => { window.dispatchEvent(new CustomEvent("cf:service", { detail: service })); scrollToId("contact"); }} className="mt-auto pt-8 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0F0F10] hover:text-[#FF5500] self-start">
        Inquire for this service <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
      </button>
    </div>
  );
}

function Services() {
  return (
    <section id="services" className="py-16 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHead
          kicker="What we do"
          title={<>Three pillars. <span className="text-[#A1A1AA]">One goal — inbound demand.</span></>}
          sub="Every deliverable is engineered around a single metric that matters to you: qualified people raising their hand."
        />
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-6">
          <Reveal className="lg:col-span-4 lg:row-span-2 flex">
            <ServiceCard
              className="w-full"
              icon={UserRound}
              tag="Face-led lead generation"
              title="Personal Branding & Social Media Growth"
              desc="End-to-end face-to-camera content systems for professionals. You teach, we package it — so your audience trusts you before they ever walk in."
              service="Personal Branding"
              bullets={[
                "Positioning, content pillars & hook library",
                "Done-for-you scripts, shoot plans & teleprompter-ready drafts",
                "Profile optimisation built to convert followers into DMs",
                "Weekly posting, analytics review & iteration",
              ]}
            >
              <div className="mt-7 grid grid-cols-3 gap-2 sm:gap-3">
                {[["70K+", "Surat · ~1 yr"], ["42K+", "Rajkot · 6–7 mo"], ["2.36L+", "Surat · growth phase"]].map(([v, l]) => (
                  <div key={l} className="min-w-0 rounded-2xl border border-[#EAEAEA] bg-[#FAFAFA] p-3 sm:p-4">
                    <p className="text-[17px] min-[380px]:text-[19px] sm:text-[22px] md:text-[26px] font-extrabold tracking-tight text-[#0F0F10] whitespace-nowrap">{v}</p>
                    <p className="mt-1 text-[12px] md:text-[12.5px] leading-snug text-[#52525B]">{l}</p>
                  </div>
                ))}
              </div>
            </ServiceCard>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-2 flex">
            <ServiceCard
              className="w-full"
              icon={Wand2}
              tag="Hook-driven"
              title="AI Marketing & Visual Storytelling Ads"
              desc="Commercial-grade ads without the commercial-grade shoot."
              service="AI Ads"
              bullets={["Cinematic AI Ads", "Cinematic Jewelry Ads", "Product-Focused AI Ads", "Dynamic Motion Ads", "AI UGC Ads"]}
            />
          </Reveal>
          <Reveal delay={180} className="lg:col-span-2 flex">
            <ServiceCard
              className="w-full"
              icon={Scissors}
              tag="Retention-first"
              title="High-Retention Video Editing"
              desc="Every cut earns the next second of attention."
              service="Video Editing"
              bullets={["Short-form reels & shorts", "Educational explainers", "Patient & client testimonials"]}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   4. Results / case studies
   ============================================================ */
function CaseCard({ c, onProof, i }) {
  const initials = c.name.replace("Dr. ", "").split(" ").map((w) => w[0]).join("").slice(0, 2);
  return (
    <Reveal delay={i * 80} className="flex">
      <article className="cf-card group flex w-full flex-col rounded-[24px] border border-[#EAEAEA] bg-white p-6 md:p-7">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FFB020] to-[#FF4A1C] text-[15px] font-bold text-white">{initials}</div>
          <div className="min-w-0">
            <h3 className="flex items-center gap-1.5 text-[17px] font-bold text-[#0F0F10]">
              <span className="truncate">{c.name}</span> <BadgeCheck size={16} className="shrink-0 text-[#FF5500]" />
            </h3>
            <div className="mt-1 flex flex-wrap gap-1.5">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FAFAFA] border border-[#EAEAEA] px-2 py-0.5 text-[12px] text-[#52525B]"><Stethoscope size={11} /> {c.specialty}</span>
              {!isPlaceholder(c.city) && <span className="inline-flex items-center gap-1 rounded-full bg-[#FAFAFA] border border-[#EAEAEA] px-2 py-0.5 text-[12px] text-[#52525B]"><MapPin size={11} /> {c.city}</span>}
            </div>
          </div>
        </div>

        <div className="mt-7">
          {c.followers ? (
            <>
              <p className="text-[44px] md:text-[52px] font-extrabold leading-none tracking-[-0.04em] text-[#0F0F10]">
                <Counter to={c.followers} />
              </p>
              <p className="mt-2 flex items-center gap-1.5 text-[13.5px] text-[#52525B]">
                <TrendingUp size={14} className="text-[#FF5500]" /> Instagram followers · {c.timeframe}
              </p>
            </>
          ) : (
            <>
              <p className="text-[32px] md:text-[38px] font-extrabold leading-none tracking-[-0.03em] text-[#0F0F10]">{c.highlight}</p>
              <p className="mt-2 flex items-center gap-1.5 text-[13.5px] text-[#52525B]"><Film size={14} className="text-[#FF5500]" /> High-trust healthcare production</p>
            </>
          )}
        </div>

        <p className="mt-5 text-[14.5px] leading-relaxed text-[#52525B]">{c.summary}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {c.services.map((s) => <span key={s} className="rounded-full bg-[#FFF4EE] px-2.5 py-1 text-[12px] font-medium text-[#E04A00]">{s}</span>)}
        </div>

        <div className="mt-auto pt-7 grid grid-cols-2 gap-2">
          <a href={isPlaceholder(c.instagram) ? "#" : c.instagram} target="_blank" rel="noreferrer" data-slot="[INSERT_IG_LINK]"
             className="inline-flex min-h-[44px] items-center whitespace-nowrap justify-center gap-1.5 rounded-full border border-[#EAEAEA] px-2 py-2.5 text-[12.5px] min-[360px]:px-3 min-[360px]:text-[13px] font-semibold text-[#0F0F10] transition-colors hover:border-[#0F0F10]">
            <Instagram size={15} /> Profile
          </a>
          <button onClick={() => onProof(c)} className="inline-flex min-h-[44px] items-center whitespace-nowrap justify-center gap-1.5 rounded-full bg-[#0F0F10] px-2 py-2.5 text-[12.5px] min-[360px]:px-3 min-[360px]:text-[13px] font-semibold text-white transition-colors hover:bg-[#FF5500]">
            <ShieldCheck size={15} /> Verified Proof
          </button>
        </div>
      </article>
    </Reveal>
  );
}

function Results({ onProof }) {
  const total = SITE_DATA.caseStudies.reduce((a, c) => a + (c.followers || 0), 0);
  return (
    <section id="results" className="bg-[#FAFAFA] py-16 md:py-32 border-y border-[#EAEAEA]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHead
            kicker="Healthcare results"
            title={<>Doctors trust us with their name. <span className="text-[#A1A1AA]">Here's what it built.</span></>}
            sub="From homeopaths in Surat to specialists in Kutch — real practices, real followings, real patient enquiries."
          />
          <Reveal className="mb-12 md:mb-16 shrink-0 rounded-3xl border border-[#EAEAEA] bg-white px-7 py-6">
            <p className="text-[13px] font-medium text-[#52525B]">Combined audience built</p>
            <p className="mt-1 text-[40px] font-extrabold leading-none tracking-[-0.04em] text-[#FF5500]"><Counter to={total} /></p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SITE_DATA.caseStudies.map((c, i) => <CaseCard key={c.name} c={c} i={i} onProof={onProof} />)}
          <Reveal delay={400} className="flex">
            <div className="flex w-full flex-col justify-between rounded-[24px] bg-[#FF5500] p-7 text-white">
              <div>
                <Sparkles size={26} />
                <h3 className="mt-6 text-[26px] font-extrabold leading-tight tracking-[-0.02em]">Your practice could be the next card here.</h3>
                <p className="mt-3 text-[15px] text-white/85">We take on a limited number of healthcare partners each quarter to protect results.</p>
              </div>
              <button onClick={() => scrollToId("contact")} className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-[14px] font-bold text-[#0F0F10] transition-transform hover:-translate-y-0.5">
                Claim a strategy call <ArrowRight size={16} />
              </button>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-10 flex flex-col items-center justify-center gap-3 rounded-2xl border border-[#EAEAEA] bg-white px-5 py-4 text-center sm:flex-row">
          <ShieldCheck size={18} className="text-[#FF5500]" />
          <p className="text-[14px] text-[#52525B]"><span className="font-semibold text-[#0F0F10]">Real metrics backed by verified analytics & screen-recorded proof.</span> Click "Verified Proof" on any card.</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ============================================================
   5. Portfolio (filterable)
   ============================================================ */
const CAT_ORDER = ["Cinematic AI Ads", "Cinematic Jewelry", "International Clients", "Motion Ads", "AI UGC Ads", "Product Ads", "Personal Branding", "Patient Testimonials"];
const FILTERS = ["All", ...CAT_ORDER.filter((c) => SITE_DATA.portfolio.some((p) => p.category === c)),
  ...[...new Set(SITE_DATA.portfolio.map((p) => p.category))].filter((c) => !CAT_ORDER.includes(c))];
const CAT_ICON = {
  "Cinematic AI Ads": Clapperboard, "Product Ads": Box, "Cinematic Jewelry": Gem,
  "International Clients": Globe, "AI UGC Ads": Smartphone, "Motion Ads": Zap,
  "Personal Branding": UserRound, "Patient Testimonials": Stethoscope,
};
const CAT_BG = {
  "Cinematic AI Ads": "radial-gradient(80% 70% at 75% 25%, rgba(255,85,0,.75), transparent 60%), linear-gradient(160deg, #1a1a1d, #0F0F10)",
  "Cinematic Jewelry": "radial-gradient(70% 60% at 30% 30%, rgba(255,176,32,.7), transparent 60%), radial-gradient(60% 50% at 80% 80%, rgba(255,85,0,.45), transparent 60%), #120c06",
  "International Clients": "radial-gradient(90% 70% at 80% 20%, rgba(255,107,26,.8), transparent 55%), linear-gradient(200deg, #2a1408, #0F0F10)",
  "Motion Ads": "linear-gradient(150deg, #FF5500 0%, #FF6B1A 45%, #FFB020 100%)",
  "AI UGC Ads": "radial-gradient(70% 60% at 20% 80%, rgba(255,85,0,.7), transparent 60%), linear-gradient(170deg, #27272A, #0F0F10)",
  "Product Ads": "radial-gradient(70% 60% at 50% 30%, rgba(255,176,32,.6), transparent 60%), #1a1a1d",
  "Personal Branding": "radial-gradient(70% 60% at 75% 30%, rgba(255,85,0,.55), transparent 60%), linear-gradient(160deg, #3f3f46, #0F0F10)",
  "Patient Testimonials": "radial-gradient(70% 60% at 25% 30%, rgba(255,107,26,.45), transparent 60%), linear-gradient(160deg, #27272A, #0F0F10)",
};

/* Clickable poster cover for a video or collection.
   Layers: designed background → real frame (custom cover or Drive thumbnail) → shade → text + play. */
function VideoCover({ item, videoId, coverSrc, big = false, compact = false, className = "" }) {
  const Icon = CAT_ICON[item.category] || Film;
  const [fallback, setFallback] = useState(0); // 0 = local cover, 1 = Drive thumbnail, 2 = designed poster only
  const local = item.cover && !isPlaceholder(item.cover) ? item.cover : coverSrc;
  const src = fallback === 0 && local ? local : fallback <= 1 && videoId ? driveThumb(videoId) : null;
  const imgOk = !!src;
  const count = item.videos?.length || 0;
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: CAT_BG[item.category] || "#0F0F10" }}>
      {/* film grain lines for a poster feel */}
      <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "repeating-linear-gradient(0deg, #fff 0 1px, transparent 1px 3px)" }} />
      <Icon className="absolute -right-6 -bottom-6 text-white/10 transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-6" size={big ? 260 : 170} strokeWidth={1} />
      {src && imgOk && <img src={src} alt="" loading="lazy" decoding="async" width="600" height="1067" onError={() => setFallback((f) => (f === 0 && local ? 1 : 2))} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/10" />

      <div className={`absolute inset-0 flex flex-col ${big ? "p-5 md:p-6" : "p-4"}`}>
        <div className="flex items-start justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[12px] font-semibold text-white backdrop-blur-md"><Icon size={12} /> {item.category}</span>
          {(item.region || count > 1) && (
            <span className="flex shrink-0 gap-1.5">
              {item.region && <span className="rounded-full bg-[#FF5500] px-2.5 py-1 text-[12px] font-bold text-white">{item.region}</span>}
              {count > 1 && <span className="rounded-full bg-black/50 px-2.5 py-1 text-[12px] font-semibold text-white backdrop-blur-md">{count} videos</span>}
            </span>
          )}
        </div>
        <div className="flex min-h-0 flex-1 items-center justify-center py-2">
          <span className={`relative flex items-center justify-center rounded-full bg-white text-[#FF5500] shadow-2xl transition-transform duration-300 group-hover:scale-110 ${big ? "h-20 w-20" : compact ? "h-12 w-12" : "h-16 w-16"}`}>
            <span className="absolute inset-0 rounded-full bg-white/50 cf-ping" />
            <Play size={big ? 28 : compact ? 17 : 22} fill="currentColor" className="relative ml-1" />
          </span>
        </div>
        <div>
          <p className={`font-extrabold leading-[1.05] tracking-[-0.02em] text-white ${big ? "text-[26px] md:text-[34px]" : compact ? "text-[19px]" : "text-[22px]"}`}>{item.coverTitle || item.title}</p>
          <p className="mt-1 text-[12.5px] font-medium text-white/70">{[item.client, item.region].filter(Boolean).join(" · ")}</p>
          {!compact && (
            <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-[12px] font-semibold text-white backdrop-blur-md transition-colors group-hover:bg-[#FF5500]">
              <Play size={11} fill="currentColor" /> {count > 1 ? `Watch ${count} videos` : count ? "Watch now" : "Coming soon"}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function Portfolio({ onPlay }) {
  const [filter, setFilter] = useState("All");
  const [anim, setAnim] = useState(false);
  const items = SITE_DATA.portfolio.filter((p) => filter === "All" || p.category === filter);
  const choose = (f) => { if (f === filter) return; setAnim(true); setTimeout(() => { setFilter(f); setAnim(false); }, 180); };

  return (
    <section id="work" className="py-16 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHead
          kicker="AI ads & video work"
          title={<>Built to stop the thumb. <span className="text-[#A1A1AA]">Edited to hold it.</span></>}
          sub="Cinematic AI films, luxury jewelry ads, motion ads, AI UGC and doctor-led reels, for brands in India and the USA."
        />
        <Reveal className="-mx-4 mb-10 overflow-x-auto px-4 pb-2 [mask-image:linear-gradient(to_right,black_82%,transparent)] md:[mask-image:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="mr-10 flex w-max gap-2 rounded-full border border-[#EAEAEA] bg-[#FAFAFA] p-1.5 md:mr-0">
            {FILTERS.map((f) => (
              <button key={f} onClick={() => choose(f)}
                className={`min-h-[44px] rounded-full px-4 py-2.5 text-[13.5px] font-semibold whitespace-nowrap transition-all duration-300 ${filter === f ? "bg-[#FF5500] text-white shadow-[0_6px_16px_-6px_rgba(255,85,0,0.7)]" : "text-[#52525B] hover:text-[#0F0F10] hover:bg-white"}`}>
                {f}
              </button>
            ))}
          </div>
        </Reveal>

        <div className={`columns-1 sm:columns-2 lg:columns-3 gap-5 transition-all duration-200 ${anim ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"}`}>
          {items.map((p, i) => {
            return (
              <div key={p.title + i} className="mb-5 break-inside-avoid cf-stagger" style={{ animationDelay: `${i * 60}ms` }}>
                <button onClick={() => onPlay(p)} className="cf-card group block w-full overflow-hidden rounded-[24px] border border-[#EAEAEA] bg-white text-left" data-slot={p.folder || "[VIDEO_URL_PLACEHOLDER]"}>
                  <VideoCover item={p} videoId={p.videos?.[0]?.id} coverSrc={p.videos?.[0]?.cover} compact={p.ratio !== "9:16"} className={p.ratio === "9:16" ? "aspect-[9/14]" : "aspect-video"} />
                  <div className="p-5">
                    <p className="flex items-start justify-between gap-3 text-[14px] leading-relaxed text-[#52525B]">
                      {p.hook} <ArrowUpRight size={18} className="mt-0.5 shrink-0 text-[#A1A1AA] transition-all group-hover:rotate-45 group-hover:text-[#FF5500]" />
                    </p>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
        <div className="mt-10 flex justify-center">
          <a href="/work/" className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#EAEAEA] bg-white px-6 text-[14.5px] font-semibold text-[#0F0F10] transition-colors hover:border-[#FF5500] hover:text-[#FF5500]">
            Browse every video, one page each <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}


/* Portfolio collection player: Drive video + playlist */
function CollectionPlayer({ item }) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const vids = item.videos || [];
  const cur = vids[i];
  const vertical = item.ratio === "9:16";
  const folderOk = driveFolderId(item.folder);
  return (
    <div className="overflow-hidden rounded-3xl bg-white">
      <div className="flex flex-col gap-3 border-b border-[#EAEAEA] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="min-w-0">
          <p className="truncate text-[16px] font-bold text-[#0F0F10]">{item.title}</p>
          <p className="text-[13px] text-[#52525B]">{item.client}{item.region ? ` · ${item.region}` : ""} · {item.category}</p>
        </div>
        {folderOk && (
          <a href={item.folder} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[#EAEAEA] px-4 py-2 text-[13px] font-semibold text-[#0F0F10] hover:border-[#FF5500] hover:text-[#FF5500] sm:self-auto">
            <FolderOpen size={15} /> Open folder in Drive
          </a>
        )}
      </div>
      {cur?.slug && (
        <a href={`/work/${cur.slug}/`} className="flex min-h-[44px] items-center justify-between gap-3 border-b border-[#EAEAEA] bg-[#FAFAFA] px-4 text-[13px] font-semibold text-[#52525B] hover:text-[#FF5500] sm:px-5">
          <span className="truncate">Now: {cur.title}</span>
          <span className="inline-flex shrink-0 items-center gap-1">Open video page <ArrowUpRight size={14} /></span>
        </a>
      )}
      <div className={`grid gap-0 ${vids.length > 1 ? (vertical ? "md:grid-cols-[minmax(0,1fr)_260px]" : "md:grid-cols-[minmax(0,1fr)_240px]") : ""}`}>
        <div className="bg-[#0F0F10] p-3 sm:p-4">
          {cur && !playing ? (
            <button onClick={() => setPlaying(true)} aria-label={`Play ${cur.title}`} className={`group relative mx-auto block overflow-hidden rounded-2xl text-left ${vertical ? "aspect-[9/16] h-[58vh] max-w-full sm:h-[62vh]" : "aspect-video w-full"}`}>
              <VideoCover key={cur.id} item={{ ...item, cover: "", coverTitle: cur.title, videos: [cur] }} videoId={cur.id} coverSrc={cur.cover} big className="h-full w-full" />
            </button>
          ) : cur ? (
            <div className={`relative mx-auto overflow-hidden rounded-2xl bg-black ${vertical ? "aspect-[9/16] h-[58vh] max-w-full sm:h-[62vh]" : "aspect-video w-full"}`}>
              <SitePlayer key={cur.id} src={localVideo(cur.id)} poster={cur.cover} title={cur.title} fallback={`https://drive.google.com/file/d/${cur.id}/view`} />
            </div>
          ) : (
            <VideoFrame url="" ratio={item.ratio} slot={item.folder || "[VIDEO_URL_PLACEHOLDER]"} />
          )}
        </div>
        {vids.length > 1 && (
          <ol className="max-h-[30vh] overflow-y-auto border-t border-[#EAEAEA] p-2 md:max-h-[66vh] md:border-l md:border-t-0">
            {vids.map((v, k) => (
              <li key={v.id}>
                <button onClick={() => { setI(k); setPlaying(true); }} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13.5px] transition-colors ${k === i ? "bg-[#FFF4EE] font-semibold text-[#E04A00]" : "text-[#0F0F10] hover:bg-[#FAFAFA]"}`}>
                  <span className={`relative h-12 w-9 shrink-0 overflow-hidden rounded-lg bg-[#F4F4F5] ${k === i ? "ring-2 ring-[#FF5500]" : ""}`}>
                    {v.cover && <img src={v.cover} alt="" loading="lazy" decoding="async" width="96" height="170" className="h-full w-full object-cover" />}
                    {k === i && <span className="absolute inset-0 flex items-center justify-center bg-black/30 text-white"><Play size={11} fill="currentColor" /></span>}
                  </span>
                  <span className="min-w-0 truncate">{v.title}</span>
                </button>
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}

/* ============================================================
   6. Doctor video testimonials
   ============================================================ */
function InlinePlayer({ url, poster, slot, ratio = "16:9" }) {
  const [playing, setPlaying] = useState(false);
  const vertical = ratio === "9:16";
  if (playing && vertical) {
    const embed = toEmbed(url);
    return (
      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-[#0F0F10]">
        <SitePlayer src={embed?.src || url} poster={poster} title="Doctor testimonial" fallback={embed?.fallback} />
      </div>
    );
  }
  if (playing) return <VideoFrame url={url} poster={poster} slot={slot} />;
  return (
    <button onClick={() => setPlaying(true)} className={`group relative block w-full overflow-hidden rounded-2xl bg-[#0F0F10] ${vertical ? "aspect-[9/16]" : "aspect-video"}`} aria-label="Play testimonial" data-slot={slot}>
      {poster ? <img src={poster} alt="Doctor testimonial video cover" loading="lazy" decoding="async" width="600" height="1067" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" /> : <div className="absolute inset-0 cf-reel-bg" />}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-white text-[#FF5500] shadow-2xl transition-transform group-hover:scale-110">
          <span className="absolute inset-0 rounded-full bg-white/50 cf-ping" />
          <Play size={28} fill="currentColor" className="relative ml-1" />
        </span>
      </span>
      <span className="absolute bottom-4 left-4 rounded-full bg-white/10 px-3 py-1 text-[12px] font-medium text-white backdrop-blur-md">Doctor testimonial</span>
    </button>
  );
}

function Testimonials() {
  const all = SITE_DATA.doctorTestimonials;
  const real = all.filter((t) => !isPlaceholder(t.video));
  const list = real.length ? real : all;
  return (
    <section id="testimonials" className="bg-[#FAFAFA] py-16 md:py-32 border-y border-[#EAEAEA]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHead center kicker="In their words" title="What doctors say about us." sub="Unscripted. Hear it straight from the practitioners we partner with." />
        <div className={`grid grid-cols-1 gap-6 ${list.length > 1 && !list.some((t) => t.ratio === "9:16") ? "lg:grid-cols-2" : ""}`}>
          {list.map((t, i) => t.ratio === "9:16" ? (
            <Reveal key={i} delay={i * 120}>
              <figure className="cf-card mx-auto grid max-w-5xl items-center gap-6 rounded-[32px] border border-[#EAEAEA] bg-white p-3 md:grid-cols-[minmax(0,340px)_minmax(0,1fr)] md:gap-10 md:p-4">
                <div className="mx-auto w-full max-w-[340px]">
                  <InlinePlayer url={t.video} poster={t.poster} ratio="9:16" slot={`[DOCTOR_TESTIMONIAL_VIDEO_${i + 1}]`} />
                  {t.page && (
                    <a href={`/work/${t.page}/`} className="mt-1 flex min-h-[44px] items-center justify-center gap-1 text-[13px] font-semibold text-[#52525B] hover:text-[#FF5500]">
                      Open video page <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
                <div className="px-3 pb-5 md:px-0 md:pb-0 md:pr-6">
                  <Quote size={36} className="text-[#FF5500]" fill="#FF5500" />
                  {t.quote && !isPlaceholder(t.quote)
                    ? <blockquote className="mt-4 text-[24px] md:text-[32px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#0F0F10]">“{t.quote}”</blockquote>
                    : <p className="mt-4 text-[28px] md:text-[40px] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#0F0F10]">{t.headline}</p>}
                  <div className="mt-7 grid gap-3 sm:grid-cols-2">
                    {(t.doctors || []).map((d) => (
                      <div key={d.name} className="rounded-2xl border border-[#EAEAEA] bg-[#FAFAFA] p-4">
                        <div className="flex items-center gap-2.5">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FFB020] to-[#FF4A1C] text-[12px] font-bold text-white">
                            {d.name.replace("Dr. ", "").split(" ").map((w) => w[0]).join("")}
                          </div>
                          <p className="flex items-center gap-1 text-[14.5px] font-bold text-[#0F0F10]">{d.name} <BadgeCheck size={14} className="text-[#FF5500]" /></p>
                        </div>
                        <p className="mt-2 text-[12.5px] text-[#52525B]">{d.clinic}</p>
                        <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#FFF4EE] px-2.5 py-1 text-[12px] font-semibold text-[#E04A00]"><TrendingUp size={12} /> {d.result}</p>
                      </div>
                    ))}
                  </div>
                  {t.takeaways && (
                    <ul className="mt-6 space-y-2.5">
                      {t.takeaways.map((k) => <li key={k} className="flex items-start gap-2.5 text-[15px] text-[#0F0F10]"><Check size={17} className="mt-0.5 shrink-0 text-[#FF5500]" /> {k}</li>)}
                    </ul>
                  )}
                  {t.language && <p className="mt-6 border-t border-[#EAEAEA] pt-4 text-[13px] text-[#A1A1AA]">Video in {t.language}</p>}
                </div>
              </figure>
            </Reveal>
          ) : (
            <Reveal key={i} delay={i * 120}>
              <figure className="cf-card h-full rounded-[28px] border border-[#EAEAEA] bg-white p-3">
                <InlinePlayer url={t.video} poster={t.poster} slot={`[DOCTOR_TESTIMONIAL_VIDEO_${i + 1}]`} />
                <div className="p-5 md:p-7">
                  <Quote size={34} className="text-[#FF5500]" fill="#FF5500" />
                  <blockquote className={`mt-4 text-[19px] md:text-[21px] font-semibold leading-snug tracking-[-0.01em] ${isPlaceholder(t.quote) ? "text-[#A1A1AA] italic" : "text-[#0F0F10]"}`}>
                    {isPlaceholder(t.quote) ? t.quote : `“${t.quote}”`}
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-[#EAEAEA] pt-5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF4EE] text-[#FF5500]"><Stethoscope size={18} /></div>
                    <div>
                      <p className="text-[15px] font-bold text-[#0F0F10]">{t.name}</p>
                      <p className="text-[13px] text-[#52525B]">{t.title}</p>
                    </div>
                  </figcaption>
                </div>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   7. Process
   ============================================================ */
const STEPS = [
  { icon: Search, t: "Audit & Hook Strategy", d: "We study your niche, competitors and audience to find the angles that earn attention." },
  { icon: PenTool, t: "Scripting & Storyboarding", d: "Every video is written before it's filmed — hooks, beats and a clear call to action." },
  { icon: Wand2, t: "AI Visuals & Precision Editing", d: "Cinematic AI visuals and retention-first edits, polished frame by frame." },
  { icon: Rocket, t: "Publish, Scale & Convert Leads", d: "We post, measure and double down on what turns viewers into enquiries." },
];
function Process() {
  return (
    <section className="py-16 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHead kicker="How Contentify works" title={<>From first call to first lead <span className="text-[#A1A1AA]">in four steps.</span></>} />
        <div className="relative grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          <div className="pointer-events-none absolute left-0 right-0 top-[52px] hidden h-px bg-[#EAEAEA] lg:block">
            <div className="cf-line h-px bg-[#FF5500]" />
          </div>
          {STEPS.map(({ icon: I, t, d }, i) => (
            <Reveal key={t} delay={i * 120}>
              <div className="cf-card group relative h-full rounded-[24px] border border-[#EAEAEA] bg-white p-7">
                <div className="flex items-center justify-between">
                  <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#EAEAEA] bg-white text-[#0F0F10] transition-all duration-300 group-hover:border-[#FF5500] group-hover:bg-[#FF5500] group-hover:text-white">
                    <I size={22} />
                  </div>
                  <span className="text-[13px] font-semibold text-[#A1A1AA]">Step {i + 1}</span>
                </div>
                <h3 className="mt-6 text-[19px] font-bold leading-snug text-[#0F0F10]">{t}</h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#52525B]">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   8. Contact / project inquiry
   ============================================================ */
const PROFESSIONS = ["Doctor", "Clinic", "Brand", "Creator"];
const SERVICES = ["Personal Branding", "AI Ads", "Video Editing", "Full Package"];

function Contact() {
  const empty = { name: "", profession: "Doctor", services: [], handle: "", whatsapp: "" };
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | done

  useEffect(() => {
    const pre = (e) => setForm((f) => ({ ...f, services: f.services.includes(e.detail) ? f.services : [...f.services, e.detail] }));
    window.addEventListener("cf:service", pre);
    return () => window.removeEventListener("cf:service", pre);
  }, []);

  const set = (k, v) => { setForm((f) => ({ ...f, [k]: v })); setErrors((e) => ({ ...e, [k]: undefined })); };
  const toggle = (s) => set("services", form.services.includes(s) ? form.services.filter((x) => x !== s) : [...form.services, s]);

  const summary = `New project request — ${form.name} (${form.profession})\nServices: ${form.services.join(", ")}\nIG/Website: ${form.handle || "—"}\nWhatsApp: ${form.whatsapp}`;

  const submit = async (e) => {
    e.preventDefault();
    const er = {};
    if (!form.name.trim()) er.name = "Please tell us your name.";
    if (!form.services.length) er.services = "Pick at least one service.";
    if (form.whatsapp.replace(/\D/g, "").length < 10) er.whatsapp = "Enter a valid WhatsApp number.";
    setErrors(er);
    if (Object.keys(er).length) return;
    setStatus("sending");
    try {
      if (SITE_DATA.formEndpoint) {
        await fetch(SITE_DATA.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      } else {
        await new Promise((r) => setTimeout(r, 900));
      }
    } catch (_) { /* still show confirmation; WhatsApp fallback below */ }
    setStatus("done");
  };

  const input = "w-full rounded-2xl border bg-white px-4 py-3.5 text-[16px] text-[#0F0F10] placeholder:text-[#A1A1AA] outline-none transition-all focus:border-[#FF5500] focus:ring-4 focus:ring-[#FF5500]/10";

  return (
    <section id="contact" className="py-16 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 overflow-hidden rounded-[32px] border border-[#EAEAEA] lg:grid-cols-5">
          {/* Left — pitch */}
          <div className="relative bg-[#0F0F10] p-8 md:p-12 lg:col-span-2 overflow-hidden">
            <div className="pointer-events-none absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-[#FF5500]/30 blur-3xl" />
            <Reveal className="relative">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[13px] font-medium text-white/80">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF5500] cf-blink" /> Taking new partners this month
              </span>
              <h2 className="mt-6 text-[34px] md:text-[44px] font-extrabold leading-[1.05] tracking-[-0.03em] text-white">
                Let's build the brand your expertise already earned.
              </h2>
              <p className="mt-5 text-[16px] leading-relaxed text-white/70">
                Tell us where you are today. Within 24 hours you'll get a tailored proposal: content angles, a posting plan and the exact deliverables we'd ship in month one.
              </p>
              <ul className="mt-8 space-y-3">
                {["Free 30-minute strategy call", "Custom hook & content audit", "No lock-in — results earn the renewal"].map((t) => (
                  <li key={t} className="flex items-center gap-3 text-[15px] text-white"><CheckCircle2 size={18} className="text-[#FF6B1A]" /> {t}</li>
                ))}
              </ul>
              <Magnetic href={waLink()} className="mt-10 w-full sm:w-auto rounded-full bg-[#25D366] px-6 py-3.5 text-[15px] font-semibold text-white hover:brightness-105">
                <MessageCircle size={18} /> Chat on WhatsApp
              </Magnetic>
              <ContactLinks dark className="mt-8 border-t border-white/10 pt-6" />
            </Reveal>
          </div>

          {/* Right — form */}
          <div className="bg-white p-8 md:p-12 lg:col-span-3">
            {status === "done" ? (
              <div className="flex h-full flex-col items-center justify-center py-10 text-center cf-pop">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF4EE] text-[#FF5500]"><CheckCircle2 size={32} /></div>
                <h3 className="mt-6 text-[28px] font-extrabold tracking-tight text-[#0F0F10]">Request received, {form.name.split(" ")[0]}.</h3>
                <p className="mt-3 max-w-md text-[15.5px] text-[#52525B]">Your proposal for <span className="font-semibold text-[#0F0F10]">{form.services.join(", ")}</span> is being prepared. We'll reach you on WhatsApp within 24 hours.</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a href={waLink(summary)} target="_blank" rel="noreferrer" className={`${btnPrimary} inline-flex items-center gap-2`}><MessageCircle size={17} /> Fast-track on WhatsApp</a>
                  <button onClick={() => { setForm(empty); setStatus("idle"); }} className={btnOutline}>Send another</button>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="space-y-6">
                <div>
                  <h3 className="text-[24px] font-extrabold tracking-tight text-[#0F0F10]">Start your project</h3>
                  <p className="mt-1 text-[14.5px] text-[#52525B]">Takes 60 seconds. No spam, ever.</p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-[13.5px] font-semibold text-[#0F0F10]">Your name</span>
                    <input id="cf-name" value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Dr. Ananya Mehta" className={`${input} ${errors.name ? "border-red-400" : "border-[#EAEAEA]"}`} />
                    {errors.name && <span className="mt-1.5 block text-[12.5px] text-red-500">{errors.name}</span>}
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-[13.5px] font-semibold text-[#0F0F10]">WhatsApp number</span>
                    <input id="cf-wa" type="tel" inputMode="tel" value={form.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} placeholder="+91 98765 43210" className={`${input} ${errors.whatsapp ? "border-red-400" : "border-[#EAEAEA]"}`} />
                    {errors.whatsapp && <span className="mt-1.5 block text-[12.5px] text-red-500">{errors.whatsapp}</span>}
                  </label>
                </div>

                <div>
                  <span className="mb-2 block text-[13.5px] font-semibold text-[#0F0F10]">You are a…</span>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {PROFESSIONS.map((p) => (
                      <button type="button" key={p} onClick={() => set("profession", p)}
                        className={`rounded-2xl border px-4 py-3 text-[14px] font-semibold transition-all ${form.profession === p ? "border-[#FF5500] bg-[#FFF4EE] text-[#E04A00]" : "border-[#EAEAEA] text-[#52525B] hover:border-[#0F0F10]"}`}>
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="mb-2 block text-[13.5px] font-semibold text-[#0F0F10]">Service needed <span className="font-normal text-[#A1A1AA]">(pick any)</span></span>
                  <div className="flex flex-wrap gap-2">
                    {SERVICES.map((s) => {
                      const on = form.services.includes(s);
                      return (
                        <button type="button" key={s} onClick={() => toggle(s)} aria-pressed={on}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-[14px] font-semibold transition-all ${on ? "border-[#FF5500] bg-[#FF5500] text-white" : "border-[#EAEAEA] text-[#52525B] hover:border-[#0F0F10]"}`}>
                          {on && <Check size={14} />} {s}
                        </button>
                      );
                    })}
                  </div>
                  {errors.services && <span className="mt-1.5 block text-[12.5px] text-red-500">{errors.services}</span>}
                </div>

                <label className="block">
                  <span className="mb-2 block text-[13.5px] font-semibold text-[#0F0F10]">Instagram handle or website</span>
                  <input id="cf-handle" value={form.handle} onChange={(e) => set("handle", e.target.value)} placeholder="@yourclinic or yourbrand.com" className={`${input} border-[#EAEAEA]`} />
                </label>

                <Magnetic type="submit" strength={0.15} className={`${btnPrimary} w-full !py-4 !text-[16px] disabled:opacity-70`} disabled={status === "sending"}>
                  {status === "sending" ? (<><span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> Sending…</>) : (<>Request My Proposal <ArrowRight size={18} /></>)}
                </Magnetic>
                <p className="text-center text-[12.5px] text-[#A1A1AA]">We reply within 24 hours on WhatsApp.</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* Email, phone and studio address, as tappable links */
function ContactLinks({ dark = false, className = "" }) {
  const b = SITE_DATA.brand;
  const tone = dark ? "text-white/80 hover:text-white" : "text-[#52525B] hover:text-[#FF5500]";
  const icon = dark ? "text-[#FF6B1A]" : "text-[#FF5500]";
  const items = [
    { I: Mail, href: `mailto:${b.email}`, text: b.email },
    { I: Phone, href: `tel:+${b.whatsappNumber}`, text: b.phoneDisplay },
    { I: MapPin, href: b.mapLink, text: b.address, ext: true, sub: "Open in Google Maps" },
  ];
  return (
    <ul className={`text-[14.5px] ${className}`}>
      {items.map(({ I, href, text, ext, sub }) => (
        <li key={href}>
          <a href={href} {...(ext ? { target: "_blank", rel: "noreferrer" } : {})} className={`group flex min-h-[44px] items-start gap-2.5 py-2.5 transition-colors ${tone}`}>
            <I size={16} className={`mt-0.5 shrink-0 ${icon}`} />
            <span className="leading-snug">
              {text}
              {sub && <span className={`mt-1 block text-[12.5px] font-semibold ${dark ? "text-[#FF6B1A]" : "text-[#FF5500]"} group-hover:underline`}>{sub} →</span>}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/* ============================================================
   FAQ
   ============================================================ */
function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="bg-white py-16 md:py-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHead center kicker="FAQ" title="Questions doctors and brands ask us." sub="Short answers. For anything else, message us on WhatsApp." />
        <div className="divide-y divide-[#EAEAEA] rounded-[28px] border border-[#EAEAEA] bg-white">
          {SITE_DATA.faq.map((f, i) => (
            <div key={f.q} className="px-5 md:px-7">
              <h3>
                <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-4 py-5 text-left text-[16.5px] font-bold text-[#0F0F10]">
                  {f.q}
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#EAEAEA] text-[#FF5500] transition-transform ${open === i ? "rotate-45" : ""}`}><Plus size={16} /></span>
                </button>
              </h3>
              <div className={`grid transition-all duration-300 ${open === i ? "grid-rows-[1fr] pb-5" : "grid-rows-[0fr]"}`}>
                <p className="overflow-hidden text-[15px] leading-relaxed text-[#52525B]">{f.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   Structured data (JSON-LD) for search engines, built from SITE_DATA
   ============================================================ */
const SITE_URL = "https://www.contentyfi.com/";
function StructuredData() {
  const b = SITE_DATA.brand;
  const graph = [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}#business`,
      name: b.name,
      alternateName: ["Contentyfi", "contentyfi.com"],
      url: SITE_URL,
      logo: `${SITE_URL}logo.png`,
      image: `${SITE_URL}og-image.jpg`,
      description: "Content studio in Surat for doctors, clinics and brands: personal branding reels, patient testimonial films, cinematic AI ads, AI UGC ads and video editing.",
      email: b.email,
      telephone: "+91-84908-02451",
      address: {
        "@type": "PostalAddress",
        streetAddress: "207, Blue Stone, Pursottam Nagar Society, Sagwadi, Nana Varachha",
        addressLocality: "Surat",
        addressRegion: "Gujarat",
        postalCode: "395013",
        addressCountry: "IN",
      },
      hasMap: b.mapLink,
      areaServed: [{ "@type": "Country", name: "India" }, { "@type": "Country", name: "United States" }],
      knowsAbout: ["Personal branding for doctors", "Healthcare marketing", "Instagram growth", "Patient testimonial videos", "Cinematic AI ads", "AI UGC ads", "Video editing"],
      makesOffer: ["Personal Branding for Doctors", "Cinematic AI Ads", "AI UGC Ads", "Patient Testimonial Videos", "Video Editing"].map((n) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: n } })),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}#website`,
      url: SITE_URL,
      name: b.name,
      alternateName: "Contentyfi",
      inLanguage: "en-IN",
      publisher: { "@id": `${SITE_URL}#business` },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}#faq`,
      mainEntity: SITE_DATA.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }) }} />;
}

/* ============================================================
   9. Footer
   ============================================================ */
function Footer() {
  const s = SITE_DATA.socials;
  const socials = [
    { icon: Instagram, href: s.instagram, label: "Instagram" },
    { icon: Youtube, href: s.youtube, label: "YouTube" },
    { icon: Linkedin, href: s.linkedin, label: "LinkedIn" },
    { icon: MessageCircle, href: waLink(), label: "WhatsApp" },
  ];
  return (
    <footer className="border-t border-[#EAEAEA] bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Logo />
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-[#52525B]">{SITE_DATA.brand.tagline}</p>
            <div className="mt-6 flex gap-2">
              {socials.map(({ icon: I, href, label }) => (
                <a key={label} href={isPlaceholder(href) ? "#" : href} target="_blank" rel="noreferrer" aria-label={label}
                   className="flex h-10 w-10 items-center justify-center rounded-full border border-[#EAEAEA] text-[#0F0F10] transition-all hover:-translate-y-0.5 hover:border-[#FF5500] hover:bg-[#FF5500] hover:text-white">
                  <I size={17} />
                </a>
              ))}
            </div>
          </div>
          <div>
            <p className="text-[13px] font-semibold text-[#0F0F10]">Explore</p>
            <ul className="mt-2">
              {[...NAV, { id: "contact", label: "Start a Project" }].map((n) => (
                <li key={n.id}><a href={`#${n.id}`} onClick={(e) => { e.preventDefault(); scrollToId(n.id); }} className="inline-flex min-h-[44px] items-center text-[14.5px] text-[#52525B] hover:text-[#FF5500]">{n.label}</a></li>
              ))}
              <li><a href="/work/" className="inline-flex min-h-[44px] items-center text-[14.5px] text-[#52525B] hover:text-[#FF5500]">All videos</a></li>
            </ul>
          </div>
          <div>
            <p className="text-[13px] font-semibold text-[#0F0F10]">Contact</p>
            <ContactLinks className="mt-4" />
          </div>
        </div>
        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-[#EAEAEA] pt-6 text-[13px] text-[#A1A1AA] sm:flex-row">
          <p>© {new Date().getFullYear()} Contentify. All rights reserved.</p>
          <p>Built for authority. Engineered for leads.</p>
        </div>
      </div>
    </footer>
  );
}

/* ============================================================
   Global styles (fonts, keyframes) — no Tailwind config needed
   ============================================================ */
const GlobalStyles = () => (
  <style>{`
    html { scroll-behavior: smooth; }
    body { font-family: 'Plus Jakarta Sans', Inter, system-ui, sans-serif; background:#fff; color:#0F0F10; -webkit-font-smoothing: antialiased; }
    ::selection { background:#FF5500; color:#fff; }

    .cf-reveal { opacity:0; transform: translateY(28px); transition: opacity .8s cubic-bezier(.2,.7,.2,1), transform .8s cubic-bezier(.2,.7,.2,1); }
    .cf-reveal.cf-in { opacity:1; transform:none; }

    .cf-magnetic { transition: transform .25s cubic-bezier(.2,.7,.2,1), background-color .2s, border-color .2s, box-shadow .2s; will-change: transform; }

    .cf-card { transition: transform .4s cubic-bezier(.2,.7,.2,1), box-shadow .4s, border-color .4s; }
    .cf-card:hover { transform: translateY(-6px); border-color: rgba(255,85,0,.45); box-shadow: 0 0 0 4px rgba(255,85,0,.06), 0 24px 48px -24px rgba(255,85,0,.35); }

    .cf-grid { background-image: linear-gradient(#EAEAEA 1px, transparent 1px), linear-gradient(90deg, #EAEAEA 1px, transparent 1px);
      background-size: 64px 64px; mask-image: radial-gradient(ellipse at 50% 0%, #000 10%, transparent 65%); -webkit-mask-image: radial-gradient(ellipse at 50% 0%, #000 10%, transparent 65%); opacity:.6; }

    .cf-reel-bg { background: radial-gradient(60% 80% at 70% 30%, rgba(255,85,0,.55), transparent 60%), radial-gradient(50% 60% at 20% 80%, rgba(255,176,32,.35), transparent 60%), #0F0F10; animation: cf-pan 12s ease-in-out infinite alternate; background-size: 140% 140%; }
    @keyframes cf-pan { to { background-position: 100% 60%; } }

    .cf-marquee { animation: cf-marq 38s linear infinite; }
    .cf-marquee:hover { animation-play-state: paused; }
    @keyframes cf-marq { to { transform: translateX(-50%); } }

    .cf-float { animation: cf-float 6s ease-in-out infinite; }
    .cf-float-2 { animation: cf-float 7s ease-in-out -2s infinite; }
    @keyframes cf-float { 50% { transform: translateY(-10px); } }

    .cf-ping { animation: cf-ping 2s cubic-bezier(0,0,.2,1) infinite; }
    @keyframes cf-ping { 75%,100% { transform: scale(1.6); opacity: 0; } }
    .cf-blink { animation: cf-blink 1.6s ease-in-out infinite; }
    @keyframes cf-blink { 50% { opacity:.25; } }

    .cf-draw { stroke-dasharray: 240; stroke-dashoffset: 240; animation: cf-draw 1.2s .6s cubic-bezier(.6,0,.2,1) forwards; }
    @keyframes cf-draw { to { stroke-dashoffset: 0; } }

    .cf-line { width:0; animation: cf-line 2.4s .3s cubic-bezier(.6,0,.2,1) forwards; }
    @keyframes cf-line { to { width:100%; } }

    .cf-stagger { animation: cf-up .6s cubic-bezier(.2,.7,.2,1) both; }
    @keyframes cf-up { from { opacity:0; transform: translateY(16px); } }


    .cf-fade { animation: cf-fade .25s ease both; }
    .cf-range { -webkit-appearance: none; appearance: none; height: 18px; background: transparent; cursor: pointer; }
    .cf-range::-webkit-slider-runnable-track { height: 3px; border-radius: 9px; background: linear-gradient(to right, #FF5500 var(--p), rgba(255,255,255,.35) var(--p)); }
    .cf-range::-moz-range-track { height: 3px; border-radius: 9px; background: linear-gradient(to right, #FF5500 var(--p), rgba(255,255,255,.35) var(--p)); }
    .cf-range::-webkit-slider-thumb { -webkit-appearance: none; width: 12px; height: 12px; margin-top: -4.5px; border-radius: 50%; background: #fff; border: 0; }
    .cf-range::-moz-range-thumb { width: 12px; height: 12px; border-radius: 50%; background: #fff; border: 0; }
    @keyframes cf-fade { from { opacity:0; } }
    .cf-pop { animation: cf-pop .35s cubic-bezier(.2,.9,.3,1.2) both; }
    @keyframes cf-pop { from { opacity:0; transform: scale(.96) translateY(8px); } }

    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; scroll-behavior: auto !important; }
      .cf-reveal { opacity:1; transform:none; }
      .cf-line { width:100%; }
      .cf-draw { stroke-dashoffset:0; }
    }
  `}</style>
);

/* ============================================================
   App
   ============================================================ */
export default function App() {
  const [video, setVideo] = useState(null); // { url, ratio, title, slot }
  const [proof, setProof] = useState(null); // case study
  const [collection, setCollection] = useState(null); // portfolio item
  const closeVideo = useCallback(() => setVideo(null), []);
  const closeProof = useCallback(() => setProof(null), []);

  const playReel = () => setVideo({ url: SITE_DATA.hero.showreelVideo, ratio: "16:9", title: "Contentify Showreel", slot: "[HERO_SHOWREEL_VIDEO_PLACEHOLDER]" });
  return (
    <div className="min-h-screen bg-white text-[#0F0F10] overflow-x-clip">
      <GlobalStyles />
      <Navbar />
      <main>
        <Hero onPlay={playReel} />
        <Marquee />
        <BeforeAfter />
        <Services />
        <Results onProof={setProof} />
        <Showreel onPlay={playReel} />
        <Portfolio onPlay={setCollection} />
        <Testimonials />
        <Process />
        <FAQ />
        <StructuredData />
        <Contact />
      </main>
      <Footer />

      {/* Video modal */}
      <Modal open={!!video} onClose={closeVideo} label={video?.title}>
        {video && (
          <div className={video.ratio === "9:16" ? "mx-auto max-w-sm" : ""}>
            <VideoFrame url={video.url} ratio={video.ratio} slot={video.slot} />
            <p className="mt-4 text-center text-[14px] font-semibold text-white">{video.title}</p>
          </div>
        )}
      </Modal>

      {/* Portfolio collection modal */}
      <Modal open={!!collection} onClose={() => setCollection(null)} label={collection?.title}>
        {collection && <CollectionPlayer item={collection} />}
      </Modal>

      {/* Verified proof modal */}
      <Modal open={!!proof} onClose={closeProof} label="Verified proof">
        {proof && (
          <div className="overflow-hidden rounded-3xl bg-white">
            <div className="flex flex-col gap-3 border-b border-[#EAEAEA] p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF4EE] text-[#FF5500]"><ShieldCheck size={20} /></div>
                <div>
                  <p className="text-[16px] font-bold text-[#0F0F10]">{proof.name} — Verified Proof</p>
                  <p className="text-[13px] text-[#52525B]">Unedited analytics screen recording</p>
                </div>
              </div>
              {proof.followers && (
                <span className="self-start rounded-full bg-[#FF5500] px-3 py-1.5 text-[13px] font-bold text-white sm:self-auto">
                  {proof.followers.toLocaleString("en-IN")}+ followers
                </span>
              )}
            </div>
            <div className="p-3">
              <VideoFrame url={proof.proofVideo} slot="[PROOF_VIDEO_PLACEHOLDER]" />
            </div>
            <div className="flex flex-col items-center justify-between gap-3 border-t border-[#EAEAEA] p-5 sm:flex-row">
              <p className="flex items-center gap-2 text-[13px] text-[#52525B]"><BadgeCheck size={16} className="text-[#FF5500]" /> Recorded directly from the account's analytics.</p>
              <a href={proof.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0F0F10] hover:text-[#FF5500]">
                <Instagram size={16} /> View live profile <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
