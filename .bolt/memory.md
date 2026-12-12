# Project memory

## Product intent & audience

- TECHSOLVE: tech Q&A/community site (problem→solved answers, category browsing, "Ask TechSolve" AI assistant), built in React (Vite + Tailwind).
- Re-themed to a dark cinematic "AI infrastructure" landing style while keeping all TECHSOLVE content and sections.
- Backend is Supabase; app transitioning from static landing page toward database-backed content.

## Brand personality & voice

- "TECHSOLVE" identity; tone modern, confident, developer/tech-community oriented; messaging pattern "From stuck to solved".
- Page title now: "The Next Layer of Intelligence — TECHSOLVE".

## Visual design & UX direction

- Pure black stage (#050505), restrained silver/white palette, Manrope font; neon lime-green look removed.
- Hero background: full-bleed edge-to-edge looping video (silhouetted figure walking toward glowing white portal, misty ground), not an inset card; blended into page via measured bottom-fade and side-letterbox gradients on `.plate::after` (desktop and separate portrait/tablet variants).
- Header: angular bolt/S-style brand SVG mark, plain gray nav links, white pill "Ask TechSolve" button; frosted-glass burger on phones morphing to X, full-screen dark blur overlay menu with staggered link reveal.
- Buttons: white fully-rounded pills for primary CTAs, quiet white ghost text for secondary.
- Sections restyled to soft translucent surfaces, thin white borders, silver-gradient headline treatment.
- Entrance animations (rise/fade with stagger) only under `prefers-reduced-motion: no-preference`; reduced-motion collapses transitions.
- Composition rule: first viewport is a single composition — brand, nav, one headline + sub, CTA pair, full-bleed video, bottom partner strip; no cards/badges on the video.

## Decisions, constraints & rationale

- Stack: Vite + React + Tailwind; follow `.bolt/prompt` conventions (JSX, Lucide icons, `@/` alias, no extra UI/icon packages).
- three.js and the 3D animated scene were removed and replaced by the video background per spec.
- Single-file composition fidelity is a stated goal (pixel-match at 1487×1058); video degradation fallback is a plain black backdrop if URL goes offline.
- Supabase: `categories` table with RLS read access, seeded with the eight landing-page categories; categories fetched live with loading placeholders and friendly error state. Credentials injected by Bolt environment (no local `.env`); reconnecting DB from toolbar/reloading fixes preview errors. Keep auth requirements and secure storage references; never commit keys.
- Build and type checks pass; no visual/browser testing possible.

## Open questions & assumptions

- Video playback/looping unverified in preview; user should confirm it loads and loops smoothly.
- Which AI provider will back the assistant; wiring it behind a server function is the planned next step.
- Whether real Q&A content (problems, answers, solved marks) and auth/persistence will be added to Supabase next.
- Responsive behavior and animation performance across devices remain unverified.