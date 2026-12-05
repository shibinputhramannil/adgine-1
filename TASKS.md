# Adgine — Remaining Tasks

Prompt 1 is DONE. Do the tasks below **in order, one at a time**.

## Rules for the agent
- Read CLAUDE.md once for brand colours and fonts. Do not re-read the whole project — only open the files named in each task.
- Do not explain. Just make the edits.
- Keep the existing design. Do not refactor files that are not named in the task.
- Respect `prefers-reduced-motion`: no pinning, scrubbing or big motion when it is on.
- After EACH task:
  1. Run `npm run build` inside `frontend/` and fix only the errors you caused.
  2. Commit and push:
     ```
     git add .
     git commit -m "Task N: <short title>"
     git push
     ```
  3. Mark the task as `[x]` in this file, then continue to the next task.
- If a task fails twice, skip it, write the reason under it, and move on.

---

## [ ] Task 2 — Fix AI Lab channel bug
Files: `backend/ailab/serializers.py`, `backend/ailab/views.py`, `frontend/src/lib/api.ts`

- Add a `channel` field to the serializer: choices `meta`, `google`, `reel`, default `meta`.
- `generateAd()` in api.ts must send `channel` (pass it from `AiLab.tsx`).
- In views.py, return a different headline, caption and CTA for each channel, in the same style as `localFallback()` in `AiLab.tsx`. Hashtags: `#AdgineAcademy`, one channel tag, one tag from the business name.

## [ ] Task 3 — GSAP setup + Gap scroll story
Files: `frontend/src/App.tsx`, new `frontend/src/lib/anim/setup.ts`, `frontend/src/components/sections/Gap.tsx`, Gap CSS in `styles.css`

- setup.ts: register ScrollTrigger, run Lenis from `gsap.ticker` (`lenis.raf(time * 1000)`), call `ScrollTrigger.update` on Lenis scroll, `gsap.ticker.lagSmoothing(0)`. Use it in App.tsx instead of the current Lenis code. Keep the anchor-link scrolling with the -84px offset.
- Gap.tsx with `useGSAP` + ScrollTrigger:
  - Pin the section (about 150% of the viewport height), `scrub: true`.
  - Start: left card at x -25vw, right card at x +25vw, a large outlined "THE GAP" word between them.
  - On scroll: cards slide together, the college card turns grey, the agency card glows cyan, "THE GAP" fades out, and the Adgine logo (`/brand/logo.png`) drops in between them.
  - End: reveal "That's when Adgine Academy was born." word by word.
- Mobile (< 768px) and reduced motion: no pin, cards simply fade in.

## [ ] Task 4 — How it works: sticky stacking cards
Files: `frontend/src/components/sections/Journey.tsx`, Journey CSS in `styles.css`

- Each `.journey-card` is `position: sticky` with `top: calc(100px + var(--i) * 24px)`.
- As the next card arrives, the previous card scales to 0.92 and dims to 60% (GSAP ScrollTrigger scrub).
- Step numbers 01–04 are huge outline text (Unbounded, `-webkit-text-stroke`, transparent fill).
- Reduced motion: a normal list, no sticky.

## [ ] Task 5 — Simulator: smooth number animation
Files: `frontend/src/components/sections/Simulator.tsx`

- When any control changes, tween each metric from its old value to its new value in 0.5s with `gsap.to` on a proxy object, and display the formatted value.
- The chart line morphs smoothly between the old and new points (tween the point array).
- Reduced motion: values update instantly.

## [ ] Task 6 — Certifications: holographic card fan
Files: `frontend/src/components/sections/Certifications.tsx`, Certifications CSS in `styles.css`

- Desktop: fan the 3 cards at -12°, 0°, +12°, overlapping. Hover or keyboard focus lifts a card up, straightens it and brings it to the front. Cards get `tabIndex={0}`.
- Holographic foil: a rainbow gradient layer with `mix-blend-mode: color-dodge` and a shine stripe whose position follows the cursor (CSS vars `--mx`, `--my` set on pointer move).
- Mobile: a horizontal swipe row with scroll-snap.

## [ ] Task 7 — Final build check
- Run `npm run build` in `frontend/` and fix all errors and warnings.
- Check there are no console errors on page load.
- Commit and push: `Task 7: final build fixes`.
