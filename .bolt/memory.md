# Project memory

## Product intent & audience

- TECHSOLVE: tech Q&A/community site (problem→solved answers, category browsing, "Ask TechSolve" AI assistant), built in React (Vite + Tailwind).
- Dark cinematic "AI infrastructure" landing style; all TECHSOLVE content and sections retained.
- Backend is Supabase; app transitioning from static landing page toward database-backed content.

## Brand personality & voice

- "TECHSOLVE" identity; tone modern, confident, developer/tech-community oriented; messaging pattern "From stuck to solved".
- Page title: "The Next Layer of Intelligence — TECHSOLVE".

## Visual design & UX direction

- Pure black stage (#050505), restrained silver/white palette, Manrope font; no green anywhere in the 3D scene.
- **Hero background: WebGL 3D neural network** (replaced looping video): glowing orb "neurons" in rings forming a tunnel, faint synapse lines, traveling light signals. Camera flies forward on scroll with slow idle drift; soft lerp (~0.15) easing; network sways toward pointer; periodic brightness pulses travel down the tunnel. Depth fog fades scene into the black stage.
- **Glassmorphism across blended buttons/widgets** (user-directed): translucent white fills + blur so the scene glows through, thin light borders, gentle lift with brighter edge on hover. Applies to header "Ask TechSolve" pill, hero "Explore categories" CTA, chat "Send" button, status badges, chat outgoing bubbles, and the "Solved" badge (checkmark recolored white for visibility on glass). Earlier fully solid white pills superseded.
- Chat has an "Ask TechSolve" interface with send flow and status badges.
- Header: angular bolt/S-style brand SVG mark, plain gray nav links; frosted-glass burger on phones with full-screen dark blur overlay menu.
- Sections: soft translucent surfaces, thin white borders, silver-gradient headlines.
- Entrance animations gated behind `prefers-reduced-motion: no-preference`.
- First viewport is a single composition: brand, nav, headline + sub, CTA pair, full-bleed background, bottom partner strip; no cards/badges over the scene.

## Decisions, constraints & rationale

- Stack: Vite + React + Tailwind; follows `.bolt/prompt` conventions (JSX, Lucide icons, `@/` alias). three.js was reintroduced to build the neural network scene from a user-provided reference engine spec (WebGL point cloud, scroll fly-through, cursor repulsion/glow, virtual scroll, idle drift, bloom/vignette/grain post chain, loader fade-in). Only interaction/motion architecture was adapted from the reference (a flower arbor), not its visual specifics.
- Video background and its fallback/letterbox blending are obsolete (superseded by WebGL scene).
- Glass styling chosen to keep the 3D scene visible through UI chrome rather than occluding it.
- Supabase: `categories` table with RLS read access, seeded with the eight landing-page categories; fetched live with loading placeholders and friendly error state. Credentials injected by Bolt environment (no local `.env`); reconnecting DB from toolbar/reloading fixes preview errors. Keep auth requirements and secure storage references; never commit keys.
- Build and type checks pass; no visual/browser testing possible.

## Open questions & assumptions

- Glass tint/blur strength may need tuning per user feedback (offered stronger/subtler variants).
- WebGL scene unverified in preview: loop/performance across devices, scroll speed tuning, glass legibility over bright scene areas.
- Whether reference details beyond those implemented (sound, petals layer, arrow-hover dispersal, dust/god rays) should be adapted.
- Which AI provider will back the assistant; wiring it behind a server function is the planned next step.
- Whether real Q&A content (problems, answers, solved marks) and auth/persistence will be added to Supabase next.
- Responsive behavior (no horizontal scroll, headline wrapping on phone) for the new scene remains unverified.