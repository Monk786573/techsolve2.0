# Project memory

## Product intent & audience

- Rebuild of user's existing "TECHSOLVE" reference frontend as a React (Vite + Tailwind) web app.
- Product is a tech Q&A/community landing page: problem→solved answers, category browsing, and an "Ask TechSolve" AI assistant.
- Backend is now Supabase (user authorized it); app is transitioning from pure static landing page toward database-backed content.

## Brand personality & voice

- "TECHSOLVE" identity; tone is modern, energetic, developer/tech-community oriented.
- Messaging pattern: "From stuck to solved" — helpful, confident, community-driven.

## Visual design & UX direction

- Dark theme with neon lime-green glow as the primary accent.
- Animated 3D background: glowing core, rotating cube-in-cube, orbit rings, star field; reacts to scroll (three.js).
- Sticky header with "Ask TechSolve" CTA button; hero with staggered entrance animations.
- Eight category cards with 3D tilt-on-hover interaction; now loaded live from Supabase with loading placeholders and a friendly error state on fetch failure.
- "From stuck to solved" card auto-flips between problem and accepted answer while in viewport.
- Animated "COMING SOON" headline with email contact; standard footer.
- AI assistant chat section: fully interactive UI, still in preview/placeholder mode.

## Decisions, constraints & rationale

- Stack: Vite + React + Tailwind; three.js for the 3D background (justified by reference design); Supabase as backend via a shared client module.
- Follow `.bolt/prompt` conventions: JSX, Lucide React icons, `@/` path alias, no extra UI/icon packages.
- Supabase: `categories` table created with RLS read access, seeded with the eight landing-page categories; security check passed; "Pick your corner of tech" section fetches cards live instead of hard-coding.
- Supabase URL/anon key are injected by Bolt's environment (no local `.env`); if preview shows a categories error, reconnecting the DB from the toolbar or reloading the preview should fix it.
- Build and type check pass. No visual/browser testing was possible — user should verify animations.

## Open questions & assumptions

- Which AI provider will back the assistant; wiring it behind a server function is the planned next step.
- Will real Q&A content (problems, answers, solved marks) and auth/persistence be added to Supabase next?
- Responsive behavior and animation performance across devices are unverified.