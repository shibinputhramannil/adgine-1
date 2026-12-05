# Adgine Creators Academy — Website Brief (v2)

Pro-level marketing site for Adgine Creators Academy, an AI-integrated digital marketing and graphic design institute in Kerala. This is a job-application project: it must feel like an Awwwards-level site, not a template. Read this whole file before writing any code, and follow it over your own defaults.

---

## 1. Creative concept — "Launch Sequence"
The Adgine logo is a launch arrow. The site is a launch: the visitor starts with theory on the ground and scrolls up to "orbit" as an industry-ready marketer. Adgine's own story is "our journey began with a gap" — the site shows that gap literally and closes it.

Tone: confident, energetic, agency-grade. Big type, bold cuts, real motion. Not corporate, not cute.

---

## 2. Brand tokens
```
--blue:     #1A82C4   primary
--cyan:     #29C0EE   accent / glow
--indigo:   #2E3192   headings on light
--navy:     #071A2F   dark sections background
--navy-2:   #0B2A4A   cards on dark
--ink:      #0A0F1A   body text on light
--paper:    #F5F8FC   light sections background
--grad:     linear-gradient(35deg, #29C0EE 0%, #1A82C4 50%, #2E3192 100%)
```
- Display font: **Unbounded** (800/900, uppercase for big headlines). Body: **Inter** (400/500/600). Mono for HUD numbers: **JetBrains Mono**.
- Headline sizes are huge: `clamp(3rem, 11vw, 11rem)`, tight leading (0.9), tight tracking (-0.03em).
- Logo files live in `/public/brand/`. Never redraw or recolour the logo.
- Alternate sections dark navy ↔ light paper so the page has rhythm.

---

## 3. Stack — React frontend + Django backend
This is a full-stack build: the frontend is the showpiece, and the backend makes it a real product the academy can run (leads, courses and FAQs editable in Django admin).

**Frontend (`/frontend`)**
- React 18 + Vite + TypeScript, React Router
- Tailwind CSS (tokens from §2 as CSS variables)
- GSAP + ScrollTrigger (`@gsap/react` `useGSAP`) for all scroll timelines
- Lenis smooth scroll, driven by `gsap.ticker` and synced with `ScrollTrigger.update`
- Motion (framer-motion) only for component state/hover/layout, never for scroll
- React Three Fiber + drei for the 3D hero (`React.lazy` + Suspense)
- Matter.js for the tools physics pit (lazy-loaded)
- TanStack Query for API calls; axios or fetch wrapper in `src/lib/api.ts`
- react-helmet-async for per-page meta; Fontsource for self-hosted fonts
- Images as optimised WebP/AVIF with `width`/`height` and `loading="lazy"`

**Backend (`/backend`)**
- Python 3.12, Django 5, Django REST Framework
- PostgreSQL (SQLite allowed for local dev), settings via `django-environ` / `.env`
- `django-cors-headers` for the Vite dev server; Whitenoise for static files
- Apps:
  - `courses` — `Module` (order, title, slug, summary) + `Topic` (module FK, text, order). Seed from the brochure with a management command `seed_brochure`.
  - `leads` — `Enquiry` (name, phone, email optional, course_interest, preferred_time, source, created_at, status: new/contacted/enrolled). Admin with list filters, search and CSV export action.
  - `site` — `FAQ`, `Career`, `Tool`, `Stat` (hero numbers) so the client can edit content without code.
  - `ailab` — endpoint that returns a generated ad headline/caption/hashtags/CTA from templates + keyword substitution (no paid AI API by default; keep a clean hook to plug in a real LLM later via env var).
- API (all under `/api/`): `GET modules/`, `GET modules/<slug>/`, `GET faqs/`, `GET careers/`, `GET tools/`, `GET stats/`, `POST enquiries/` (validated, rate-limited with DRF throttling, honeypot field), `POST ailab/generate/`.
- Tests: pytest + pytest-django for models, serializers and the enquiry endpoint.

**Fallback rule:** the frontend must still render fully if the API is down — keep a static copy of content in `frontend/src/content/*.ts` and use it as TanStack Query `placeholderData`.

**Deploy:** frontend on Vercel or Netlify; backend on Render or Railway with managed Postgres. `VITE_API_URL` env var on the frontend.

Folder structure:
```
frontend/
  src/
    components/sections/   one folder per section
    components/ui/         RollText, SplitHeadline, Reveal, CardFan, Marquee, Cursor, MagneticButton
    lib/anim/              GSAP helpers (reveal, textRoll, marquee, pin, lenis setup)
    lib/api.ts             API client + hooks
    lib/simulator.ts       campaign simulator formulas
    content/               static fallback data
  public/brand/            logo
  public/media/            images, short muted mp4 loops
backend/
  config/                  settings, urls, wsgi
  courses/ leads/ site/ ailab/
  manage.py, requirements.txt, .env.example
README.md                  setup for both, screenshots, live links
```

---

## 4. Signature interaction patterns (build these as reusable components)
These are the "wow" layer. Use each one where noted; don't sprinkle them everywhere.

1. **Text-roll hover** (`<RollText>`): every nav link, button and card title is rendered twice, stacked; on hover the first copy slides up and the duplicate rolls in from below (overflow hidden, 0.45s expo.out, per-letter stagger 0.015s).
2. **Split giant headlines**: section titles are two lines that enter from opposite sides (line 1 from left, line 2 from right) and lock together, scrubbed to scroll. Second line in gradient text.
3. **Line-mask reveal**: paragraphs reveal line by line, each line sliding up from behind a mask.
4. **Fanned card deck** (`<CardFan>`): cards stacked in a fan (rotated -12° … +12°). Hover/tap a card to pull it up out of the fan; arrow keys move through it; focus states visible. Used for Certifications and Career roles.
5. **Multi-row marquee**: 2–3 rows of image/text tiles moving in alternating directions; scroll velocity speeds them up and skews them slightly; hover pauses a row.
6. **Pinned horizontal scroll**: a section pins and the content moves sideways as you scroll down, with a progress rail at the top. Used for the Curriculum.
7. **Sticky stacking cards**: cards pin and stack on top of each other, the previous one scaling to 0.92 and dimming. Used for "How it works".
8. **Cursor-glow border cards**: border gradient follows the cursor position (CSS vars `--mx`/`--my`), plus a gentle 3D tilt (max 6°).
9. **HUD counters**: monospaced numbers that tick up (like a running ad dashboard / video timecode) when they enter view.
10. **Magnetic buttons**: primary CTAs pull toward the cursor within 80px.
11. **Custom cursor**: small dot + ring; ring grows with a label ("Drag", "Open", "Play") over interactive areas. Desktop only.
12. **Preloader**: the logo arrow draws in (SVG stroke), a 0→100 counter in mono, then the arrow "launches" up and the page wipes in. Max 1.8s, skipped on repeat visits (sessionStorage in try/catch).

---

## 5. Sections (in order)

### 01 Hero — "Lift-off" (dark)
- 3D glass arrow (logo mark, extruded, transmission material, cyan rim light) floating and turning toward the cursor. Static image fallback on mobile/low-end.
- Giant split headline: **IMPACT, / NOT IMPRESSIONS.**
- Sub: AI-integrated Digital Marketing & Graphic Design, built inside a real agency.
- HUD strip at the bottom: `03 MONTHS · 300+ HRS · 20+ MODULES · LIVE PROJECTS` with ticking numbers.
- CTAs: "Book a free counselling call" (WhatsApp, magnetic) and "Download brochure".

### 02 The Gap (dark → light transition)
- Pinned. Left half: "What college teaches" (theory words, grey). Right half: "What agencies need" (live campaigns, ROAS, clients, in cyan).
- A vertical gap between them; scrolling closes the gap and the Adgine arrow drops in to lock it.
- Ends with a line reveal: "That's when Adgine was born."

### 03 About — Built inside an agency (light)
- Three interactive 3D keycaps (CTRL D / CTRL AGENCY / CTRL B, inspired by the brochure) that depress on hover/click and type out a short fact each.
- Short paragraph with line-mask reveal.

### 04 Why Adgine (dark)
- Bento grid of 7 cursor-glow cards: Agency-based training · Live projects & real campaigns · Internship in our agency · Placement & career support · In-depth curriculum · Performance marketing & lead gen · Latest AI tools.
- One large card contains a looping muted video or animated mini-dashboard.

### 05 How it works (light)
- Sticky stacking cards, 4 steps: **ENROL → LEARN → BUILD (live projects) → LAUNCH (internship/placement)**. Huge step numbers in outline type.

### 06 Curriculum — Mission Map (dark)
- Pinned horizontal scroll through all modules as "stages". Each card: stage number, title, 3 headline topics, "+N more". Click opens a drawer with the full topic list.
- Progress rail at the top fills as you scroll.
- Content from `GET /api/modules/` with fallback to `src/content/modules.ts` (fix the brochure errors — see §8).

### 07 Live Campaign Simulator (light) — THE stand-out feature
- A mock ads dashboard. Visitor picks a goal (Leads / Sales / Awareness), drags Budget and Audience-size sliders, picks a platform (Meta / Google).
- Reach, Clicks, CTR, CPC, Leads and ROAS animate with HUD counters; a small line chart redraws.
- Use simple, believable formulas in `lib/simulator.ts`. Clearly label: "Demo — numbers are illustrative."
- Closing line: "In 3 months, you'll run the real thing."

### 08 AI Lab (dark)
- Input: "What does your business sell?" → generates an ad headline, caption, hashtags and a CTA with a typewriter effect.
- Calls `POST /api/ailab/generate/` (templates + keyword substitution on the Django side; no paid API). Falls back to a client-side template if the API fails. Shows the "AI-integrated" promise.

### 09 Tools you'll master (light)
- Matter.js physics pit: tool name chips (Google Ads, Meta, Semrush, Ahrefs, Canva, Photoshop, Illustrator, ChatGPT, Gemini, Zapier, Mailchimp, Shopify, WooCommerce, RankMath…) drop in when the section enters view and can be dragged/thrown. Use text chips in brand style, not downloaded logo images.
- Below it, a 2-row marquee of the same tools for mobile / reduced motion.

### 10 Mentor (dark)
- Jothika VR, Digital Marketing Trainer. Parallax portrait, short bio with line reveal, certification badges (Google, HubSpot, Semrush, Meta Blueprint) as small chips.

### 11 Certifications (light)
- Card fan of 3 holographic foil cards (Adgine Certificate of Completion · STED Council · International: Google, Meta, HubSpot, Semrush, Digital Unlocked). Foil shine follows the cursor.

### 12 Careers — Orbit (dark)
- Roles orbiting the logo arrow: PPC Specialist, SEO Specialist, Content Marketer, Freelancer, Social Media Manager, Digital Marketing Strategist, Influencer Marketing Manager. Hover a role: it pulls in and shows a one-line description. Mobile: becomes a card fan.

### 13 FAQ (light)
- Accordion with smooth height animation, data from `GET /api/faqs/`. Seed placeholder Q&As (duration, timings, fees on request, eligibility, placement, online/offline) marked TODO for the client to edit in Django admin.

### 14 Final CTA + Footer (dark)
- Giant split headline: **YOUR LAUNCH / STARTS HERE.**
- Enquiry form (Name, Phone with Indian format validation, Course interest, Preferred time, hidden honeypot) with client + server validation. Posts to `POST /api/enquiries/`; success state is an animated "launch" confirmation; errors shown inline. Lead appears in Django admin. WhatsApp button beside it.
- Footer: giant outlined "ADGINE" wordmark that fills with the gradient as it scrolls into view; links, socials, address placeholder.

---

## 6. Motion rules
- One main idea per section. Motion must explain or reward, not decorate.
- Easing: `expo.out` / `power4.out`; durations 0.6–1.2s; staggers 0.03–0.08s.
- Animate only `transform` and `opacity` (and CSS vars). No layout-thrashing properties.
- Kill/revert all ScrollTriggers on unmount (`gsap.context` / `useGSAP`).
- `prefers-reduced-motion`: no pinning, no scrub, no physics, no 3D — simple fades only, marquees stopped.
- Mobile: no custom cursor, no horizontal pin (switch to swipeable cards), lighter 3D fallback.

---

## 7. Quality bar (non-negotiable)
- Lighthouse mobile: Performance ≥ 90, Accessibility ≥ 95, Best Practices 100, SEO 100.
- Responsive from 360px to 2560px; no horizontal page scroll.
- Semantic HTML, one `h1`, logical headings, alt text, visible focus rings, AA contrast, full keyboard use (card fan, accordion, simulator sliders).
- SEO: metadata, Open Graph image, JSON-LD (`EducationalOrganization` + `Course`), sitemap, robots.
- 3D, physics and video are lazy-loaded and never block first paint.
- No console errors. TypeScript strict. Components small and reusable.
- Backend: no secrets in git (`.env.example` only), `DEBUG=False` in production, CORS limited to the frontend domain, enquiry endpoint throttled, all tests pass.
- README with one-command setup for both apps, screenshots/GIFs, and both live links — the interviewer should be able to run it in 5 minutes.

---

## 8. Content fixes vs the brochure
- The "E-Commerce, Affiliate & Performance Marketing" module repeats the Email Marketing topics. Write proper topics (store setup & funnels on Shopify/WooCommerce, product feeds & shopping ads, affiliate programs, performance metrics & ROAS) and mark them for client confirmation.
- The brochure says "20+ modules" but lists 14. Keep "20+" in the hero only if the client confirms; otherwise show the real count.
- Fix typos: "Career opportunitie", missing spaces in the career descriptions, "E-A-T" → "E-E-A-T".

---

## 9. How to work
Build order:
1. Scaffold `frontend` (Vite React TS + Tailwind + tokens + fonts) and `backend` (Django + DRF + apps + models + admin + `seed_brochure` command). Get both running and talking (CORS) with one test endpoint.
2. Frontend foundation: Lenis + GSAP setup, `RollText`, `Reveal`, `SplitHeadline`, `MagneticButton`, cursor, navbar, footer.
3. Sections in the order of §5, one at a time. After each: run both servers, check desktop and 375px mobile, check reduced motion, then stop and summarise.
4. API wiring + fallbacks, enquiry form end to end, AI Lab endpoint, tests.
5. Performance/accessibility/SEO pass, README, deploy both.

Rules:
- Don't install a new library without saying why.
- Commit after every working section with a clear message.
