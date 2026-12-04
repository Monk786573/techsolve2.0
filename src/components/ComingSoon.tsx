import { useEffect, useRef, useState } from 'react';

export default function ComingSoon() {
  const [sweep, setSweep] = useState(false);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = titleRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries, ob) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setSweep(true);
            ob.disconnect();
          }
        });
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="soon" className="mx-auto max-w-[1180px] px-5 pb-36 pt-24 text-center md:pt-28">
      <h2
        ref={titleRef}
        className="font-display text-[clamp(2.6rem,1rem+8vw,7rem)] font-bold leading-none tracking-[0.06em] text-glow-grad drop-shadow-[0_0_28px_rgba(158,240,26,.35)]"
        style={{
          WebkitMaskImage: sweep
            ? undefined
            : 'linear-gradient(100deg,#000 40%,transparent 60%)',
          WebkitMaskSize: sweep ? undefined : '250% 100%',
          WebkitMaskPosition: sweep ? undefined : '100% 0',
          maskImage: sweep ? undefined : 'linear-gradient(100deg,#000 40%,transparent 60%)',
          maskSize: sweep ? undefined : '250% 100%',
          maskPosition: sweep ? undefined : '100% 0',
          animation: sweep ? 'sweep 2.2s cubic-bezier(.2,.8,.2,1) forwards' : 'none',
        }}
      >
        COMING SOON
      </h2>
      <p className="mx-auto mt-9 max-w-[36em] text-white/65">For enquiries about site work, email me:</p>
      <a
        href="mailto:himonktech@gmail.com"
        className="mx-auto mt-10 block w-fit max-w-full overflow-wrap-anywhere rounded-full border border-lime/40 bg-ink-700/80 px-8 py-4 font-display text-[clamp(1.15rem,.7rem+2.2vw,2.1rem)] font-bold shadow-[0_0_50px_-16px_#9ef01a] backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_70px_-10px_#9ef01a]"
      >
        himonktech@gmail.com
      </a>
    </section>
  );
}
