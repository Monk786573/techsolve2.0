import { useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { getCategories } from '@/lib/categories';
import type { Category } from '@/lib/categories';

function TiltCard({ ico, name, desc, index }: { ico: string; name: string; desc: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--rx', `${-y * 10}deg`);
    el.style.setProperty('--ry', `${x * 12}deg`);
    el.style.setProperty('--mx', `${(x + 0.5) * 100}%`);
    el.style.setProperty('--my', `${(y + 0.5) * 100}%`);
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] p-6 backdrop-blur-xl transition-[transform,border-color,box-shadow] duration-300 ease-out hover:border-white/25 hover:shadow-[0_20px_60px_-30px_rgba(255,255,255,.25)]"
      style={{
        transform: 'perspective(900px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg))',
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(280px circle at var(--mx,50%) var(--my,0%), rgba(255,255,255,.10), transparent 70%)',
        }}
      />
      <div className="mb-5 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/[0.04] font-sans text-xs font-bold tracking-wide text-white/90">
        {ico}
      </div>
      <h3 className="mb-2 text-lg font-semibold text-ink">{name}</h3>
      <p className="m-0 text-[0.95rem] leading-relaxed text-muted">{desc}</p>
    </div>
  );
}

function CardSkeleton() {
  return <div className="h-[176px] animate-pulse rounded-3xl border border-white/10 bg-white/[0.03]" />;
}

export default function Categories() {
  const [categories, setCategories] = useState<Category[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch(() => setError('Could not load categories. Check your connection and refresh.'));
  }, []);

  return (
    <section id="categories" className="relative mx-auto max-w-[1400px] px-6 py-24 md:px-12 md:py-32">
      <h2 className="text-[clamp(1.8rem,1.2rem+2vw,3rem)] font-light leading-[1.1] tracking-[-0.02em] text-ink">
        Pick your corner of tech
      </h2>
      <p className="mb-12 mt-4 max-w-[36em] text-muted">Eight fields, one community. Move your pointer over a card.</p>
      {error ? (
        <p className="rounded-2xl border border-white/15 bg-white/[0.04] px-5 py-4 text-sm text-muted">{error}</p>
      ) : (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-5">
          {categories === null
            ? Array.from({ length: 8 }, (_, i) => <CardSkeleton key={i} />)
            : categories.map((c, i) => <TiltCard key={c.slug} ico={c.icon} name={c.name} desc={c.description} index={i} />)}
        </div>
      )}
    </section>
  );
}
