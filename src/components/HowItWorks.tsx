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
    <section id="how" className="mx-auto max-w-[1180px] px-5 py-24 md:py-28">
      <div className="grid items-center gap-14 md:grid-cols-2">
        <div ref={sceneRef} className="grid h-[340px] place-items-center" style={{ perspective: '1100px' }} aria-hidden="true">
          <div
            className="relative h-[260px] w-full max-w-[400px] transition-transform duration-[1100ms] ease-[cubic-bezier(.2,.8,.2,1)]"
            style={{ transformStyle: 'preserve-3d', transform: solved ? 'rotateY(180deg)' : 'none', animation: 'bob 6s ease-in-out infinite' }}
          >
            {/* front: open problem */}
            <div className="absolute inset-0 flex flex-col gap-3 rounded-[22px] border border-white/10 bg-ink-800/95 p-6 shadow-[0_30px_60px_-30px_#000] [backface-visibility:hidden]">
              <span className="text-[13px] text-lime">Networking</span>
              <h3 className="font-display text-[1.25rem] font-medium leading-[1.25]">Server returns 502 after deploy</h3>
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/50 bg-white/10 px-3.5 py-1 text-[13px] font-semibold text-white">
                Unresolved
              </span>
              <div className="mt-auto rounded-[10px] bg-ink-950/95 px-3 py-2.5 font-mono text-[13px] text-lime">
                upstream prematurely closed connection
              </div>
            </div>
            {/* back: accepted answer */}
            <div className="absolute inset-0 flex flex-col gap-3 rounded-[22px] border border-lime/50 bg-ink-800/95 p-6 shadow-[0_0_50px_-14px_#9ef01a] [backface-visibility:hidden] [transform:rotateY(180deg)]">
              <span className="text-[13px] text-lime">Accepted answer</span>
              <h3 className="font-display text-[1.25rem] font-medium leading-[1.25]">Raise the proxy timeout</h3>
              <span className="pill-ok-ring inline-flex w-fit items-center gap-2 rounded-full border border-lime bg-lime/15 px-3.5 py-1 text-[13px] font-semibold text-lime">
                <svg viewBox="0 0 24 24" className={`h-4 w-4 ${solved ? '' : 'opacity-0'}`} fill="none" stroke="#9ef01a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ strokeDasharray: 24, strokeDashoffset: solved ? 0 : 24, transition: 'stroke-dashoffset .5s .7s' }}>
                  <path d="M5 12.5l4.5 4.5L19 7" />
                </svg>
                Solved
              </span>
              <div className="mt-auto rounded-[10px] bg-ink-950/95 px-3 py-2.5 font-mono text-[13px] text-white">
                proxy_read_timeout 120s;
              </div>
            </div>
          </div>
        </div>
        <div>
          <h2 className="font-display text-[clamp(1.7rem,1.2rem+2vw,2.9rem)] font-bold leading-[1.1] tracking-[-0.02em]">
            From stuck to solved
          </h2>
          <p className="mb-10 mt-3.5 max-w-[36em] text-white/65">
            Every problem starts open. When an answer works, its author marks it solved, and the fix stays easy to find.
          </p>
          <ol className="grid gap-4">
            {[
              { t: 'Share the problem', d: 'Describe what broke and what you tried.' },
              { t: 'Discuss it', d: 'Others ask questions and suggest fixes.' },
              { t: 'Mark it solved', d: 'The working answer is pinned for everyone.' },
            ].map((s) => (
              <li key={s.t} className="border-l-2 border-white/10 pl-4">
                <b className="block font-display text-[1.1rem] font-bold">{s.t}</b>
                <span className="text-white/65">{s.d}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <style>{`.pill-ok-ring.solved-ring::after{content:"";position:absolute;inset:-2px;border-radius:999px;border:2px solid #9ef01a;animation:ring-ping 2.2s 1.2s infinite}`}</style>
    </section>
  );
}
