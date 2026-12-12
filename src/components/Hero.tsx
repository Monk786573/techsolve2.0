export default function Hero() {
  return (
    <section id="top" className="relative mx-auto flex min-h-svh max-w-[1400px] flex-col justify-center px-6 pt-28 md:px-12">
      <div>
        <div
          className="mb-8 inline-flex w-fit items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.05] px-4 py-1.5 text-sm text-muted backdrop-blur-md"
          style={{ animation: 'rise .9s var(--ease) both' }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-white/80" style={{ animation: 'fade-in 2s infinite alternate' }} />
          Community platform in development
        </div>
        <h1
          className="max-w-[12em] text-[clamp(2.6rem,1.4rem+5.4vw,5.6rem)] font-light leading-[1.05] tracking-[-0.02em] text-ink"
          style={{ animation: 'rise .9s var(--ease) .06s both' }}
        >
          <span className="block">Every tech problem</span>
          <span className="block text-grad-silver">has a solution.</span>
        </h1>
        <p
          className="my-8 max-w-[36em] text-lg leading-relaxed text-muted md:mb-10"
          style={{ animation: 'rise .9s var(--ease) .14s both' }}
        >
          Share a technical problem, talk it through with people who&rsquo;ve fixed it before, and keep the answer for the next
          person who gets stuck.
        </p>
        <div className="flex flex-wrap items-center gap-6" style={{ animation: 'rise .9s var(--ease) .22s both' }}>
          <a href="#categories" className="pill px-8 py-3.5 text-[16px]">
            <span>Explore categories</span>
          </a>
          <a href="#how" className="ghost text-[16px] tracking-wide">
            See how it works
          </a>
        </div>
      </div>
    </section>
  );
}
