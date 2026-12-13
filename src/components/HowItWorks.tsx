import { useEffect, useRef, useState } from 'react';

export default function HowItWorks() {
  const [solved, setSolved] = useState(false);
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sceneRef.current;
    if (!el) return;
    let timer: number | null = null;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !timer) {
            timer = window.setInterval(() => setSolved((s) => !s), 3600);
            window.setTimeout(() => setSolved(true), 900);
          } else if (!e.isIntersecting && timer) {
            window.clearInterval(timer);
            timer = null;
          }
        });
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      if (timer) window.clearInterval(timer);
    };
  }, []);

  return (
    <section id="how" className="relative mx-auto max-w-[1400px] px-6 py-24 md:px-12 md:py-32">
      <div className="grid items-center gap-16 md:grid-cols-2">
        <div ref={sceneRef} className="grid h-[340px] place-items-center" style={{ perspective: '1200px' }} aria-hidden="true">
          <div
            className="relative h-[260px] w-full max-w-[400px] transition-transform duration-[1100ms] ease-[cubic-bezier(.22,1,.36,1)]"
            style={{ transformStyle: 'preserve-3d', transform: solved ? 'rotateY(180deg)' : 'none', animation: 'rise 1.2s var(--ease) both' }}
          >
            {/* front: open problem */}
            <div className="absolute inset-0 flex flex-col gap-3 rounded-3xl border border-white/10 bg-stage/90 p-7 shadow-[0_40px_80px_-40px_#000] [backface-visibility:hidden]">
              <span className="text-[13px] uppercase tracking-[0.18em] text-muted">Networking</span>
              <h3 className="text-[1.3rem] font-medium leading-[1.3] text-ink">Server returns 502 after deploy</h3>
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/30 px-4 py-1 text-[13px] font-medium text-white/80">
                Unresolved
              </span>
              <div className="mt-auto rounded-xl bg-white/[0.05] px-3.5 py-2.5 font-mono text-[13px] text-white/70">
                upstream prematurely closed connection
              </div>
            </div>
            {/* back: accepted answer */}
            <div className="absolute inset-0 flex flex-col gap-3 rounded-3xl border border-white/30 bg-[#0d0d0d]/95 p-7 shadow-[0_0_70px_-20px_rgba(255,255,255,.3)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
              <span className="text-[13px] uppercase tracking-[0.18em] text-muted">Accepted answer</span>
              <h3 className="text-[1.3rem] font-medium leading-[1.3] text-ink">Raise the proxy timeout</h3>
              <span className="pill-ok-ring inline-flex w-fit items-center gap-2 rounded-full border border-white/35 bg-white/15 px-4 py-1 text-[13px] font-semibold text-white backdrop-blur-xl">
                <svg
                  viewBox="0 0 24 24"
                  className={`h-4 w-4 ${solved ? '' : 'opacity-0'}`}
                  fill="none"
                  stroke="#fafafa"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ strokeDasharray: 24, strokeDashoffset: solved ? 0 : 24, transition: 'stroke-dashoffset .5s .7s' }}
                >
                  <path d="M5 12.5l4.5 4.5L19 7" />
                </svg>
                Solved
              </span>
              <div className="mt-auto rounded-xl bg-white/[0.05] px-3.5 py-2.5 font-mono text-[13px] text-white/85">
                proxy_read_timeout 120s;
              </div>
            </div>
          </div>
        </div>
        <div>
          <h2 className="text-[clamp(1.8rem,1.2rem+2vw,3rem)] font-light leading-[1.1] tracking-[-0.02em] text-ink">
            From stuck to solved
          </h2>
          <p className="mb-10 mt-4 max-w-[36em] text-muted">
            Every problem starts open. When an answer works, its author marks it solved, and the fix stays easy to find.
          </p>
          <ol className="grid gap-6">
            {[
              { t: 'Share the problem', d: 'Describe what broke and what you tried.' },
              { t: 'Discuss it', d: 'Others ask questions and suggest fixes.' },
              { t: 'Mark it solved', d: 'The working answer is pinned for everyone.' },
            ].map((s, i) => (
              <li key={s.t} className="border-l border-white/15 pl-5" style={{ animation: `rise .8s var(--ease) ${0.1 * i}s both` }}>
                <b className="mb-1 block text-[1.05rem] font-semibold text-ink">{s.t}</b>
                <span className="text-muted">{s.d}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
