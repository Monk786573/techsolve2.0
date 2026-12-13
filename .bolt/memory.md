# Project memory

## Product intent & audience

- TECHSOLVE: tech Q&A/community site (problem→solved answers, category browsing, "Ask TechSolve" AI assistant), built in React (Vite + Tailwind).
- Dark cinematic "AI infrastructure" landing style; all TECHSOLVE content and sections retained.
- Backend is Supabase; app transitioning from static landing page toward database-backed content.

## Brand personality & voice

- "TECHSOLVE" identity; tone modern, confident, developer/tech-community oriented; messaging pattern "From stuck to solved".
- Page title: "The Next Layer of Intelligence — TECHSOLVE".

## Visual design & UX direction

- Pure black stage (#050505), restrained silver/white palette, Manrope font; no neon green (and now no green anywhere in the 3D scene).
- **Hero background: WebGL 3D neural network** (replaced the looping video): glowing orb "neurons" arranged in rings forming a long tunnel, wired with faint synapse lines; small bright signals travel along connections. Camera flies forward through the tunnel on scroll; slow idle forward drift when untouched; eases via soft lerp (~0.15) so flicks glide.
- Cursor interaction: network subtly sways toward the pointer; periodic pulse waves of brightness travel down the tunnel lighting neurons/synapses (echoes reference's glow-under-cursor).
- Scene fades into the black stage with depth fog; consistent with previous bottom-fade/side-gradient blending approach.
- Header: angular bolt/S-style brand SVG mark, plain gray nav links, white pill "Ask TechSolve" button; frosted-glass burger on phones, full-screen dark blur overlay menu.
- Buttons: white fully-rounded pills for primary CTAs, quiet ghost text for secondary.
- Sections: soft translucent surfaces, thin white borders, silver-gradient headlines.
- Entrance animations gated behind `prefers-reduced-motion: no-preference`.
- First viewport is a single composition: brand, nav, headline + sub, CTA pair, full-bleed background, bottom partner strip; no cards/badges over the scene.

## Decisions, constraints & rationale

- Stack: Vite + React + Tailwind; follows `.bolt/prompt` conventions (JSX, Lucide icons, `@/` alias). three.js was reintroduced (previously removed for the video) to build the neural network scene from a user-provided reference engine spec (WebGL point cloud with scroll fly-through, cursor repulsion/glow, virtual scroll, idle drift, bloom/vignette/grain post chain, loader fade-in sequence).
- User request was to adapt that reference's engine concepts (originally a hanging wisteria/flower arbor with petals) into the site's silver-on-black palette; flower/leaf specifics were intentionally not copied, only interaction and motion architecture.
- Video background and its fallback/letterbox blending are now obsolete (superseded by the WebGL scene).
- Supabase: `categories` table with RLS read access, seeded with the eight landing-page categories; fetched live with loading placeholders and friendly error state. Credentials injected by Bolt environment (no local `.env`); reconnecting DB from toolbar/reloading fixes preview errors. Keep auth requirements and secure storage references; never commit keys.
- Build and type checks pass; no visual/browser testing possible.

## Open questions & assumptions

- WebGL scene unverified in preview: loop/performance across devices, scroll speed tuning, denser/brighter network on request.
- Whether reference details beyond those implemented (sound, petals layer, arrow-hover dispersal, dust/god rays) should be adapted.
- Which AI provider will back the assistant; wiring it behind a server function is the planned next step.
- Whether real Q&A content (problems, answers, solved marks) and auth/persistence will be added to Supabase next.
- Responsive behavior (no horizontal scroll, headline wrapping on phone) for the new scene remains unverified.