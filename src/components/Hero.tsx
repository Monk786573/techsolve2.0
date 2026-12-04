export default function Hero() {
  return (
    <section id="top" className="mx-auto flex min-h-svh max-w-[1180px] flex-col justify-center px-5 pt-32">
      <div>
        <div
          className="mb-6 inline-flex w-fit items-center gap-2.5 rounded-full border border-white/10 bg-ink-700/80 px-4 py-1.5 text-sm text-white/65 backdrop-blur-xl"
          style={{ animation: 'rise .9s cubic-bezier(.2,.8,.2,1) both' }}
        >
          <span className="h-2 w-2 rounded-full bg-lime shadow-[0_0_12px_#9ef01a]" style={{ animation: 'pulse-dot 2s infinite' }} />
          Community platform in development
        </div>
        <h1
          className="max-w-[11.5em] font-display text-[clamp(2.4rem,1.2rem+5.4vw,5.2rem)] font-bold leading-[1.02] tracking-[-0.03em]"
          style={{ animation: 'rise .9s cubic-bezier(.2,.8,.2,1) .12s both' }}
        >
          <span className="text-glow-grad">Every tech problem</span> has a solution.
        </h1>
        <p
          className="my-6 max-w-[34em] text-lg leading-relaxed text-white/65 md:mb-8"
          style={{ animation: 'rise .9s cubic-bezier(.2,.8,.2,1) .24s both' }}
        >
          Share a technical problem, talk it through with people who&rsquo;ve fixed it before, and keep the answer for the next
          person who gets stuck.
        </p>
        <div className="flex flex-wrap gap-3.5" style={{ animation: 'rise .9s cubic-bezier(.2,.8,.2,1) .36s both' }}>
          <a href="#categories" className="btn btn-hero">
            Explore categories
          </a>
          <a href="#how" className="btn">
            See how it works
          </a>
        </div>
      </div>
    </section>
  );
}
