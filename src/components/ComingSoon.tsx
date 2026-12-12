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
    <section id="soon" className="relative mx-auto max-w-[1400px] px-6 pb-40 pt-24 text-center md:pt-32">
      <h2
        ref={titleRef}
        className="text-[clamp(2.6rem,1rem+8vw,7rem)] font-light leading-none tracking-[0.04em] text-grad-silver"
        style={{
          WebkitMaskImage: sweep ? undefined : 'linear-gradient(100deg,#000 40%,transparent 60%)',
          WebkitMaskSize: sweep ? undefined : '250% 100%',
          WebkitMaskPosition: sweep ? undefined : '100% 0',
          maskImage: sweep ? undefined : 'linear-gradient(100deg,#000 40%,transparent 60%)',
          maskSize: sweep ? undefined : '250% 100%',
          maskPosition: sweep ? undefined : '100% 0',
          animation: sweep ? 'sweep 2.2s var(--ease) forwards' : 'none',
        }}
      >
        COMING SOON
      </h2>
      <p className="mx-auto mt-10 max-w-[36em] text-muted">For enquiries about site work, email me:</p>
      <a
        href="mailto:himonktech@gmail.com"
        className="mx-auto mt-10 block w-fit rounded-full border border-white/25 bg-white/[0.05] px-8 py-4 text-[clamp(1.15rem,.7rem+2.2vw,2.1rem)] font-semibold text-ink backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/50 hover:shadow-[0_16px_60px_-20px_rgba(255,255,255,.35)]"
      >
        himonktech@gmail.com
      </a>
    </section>
  );
}
