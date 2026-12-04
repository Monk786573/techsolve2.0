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
    el.style.setProperty('--rx', `${-y * 14}deg`);
    el.style.setProperty('--ry', `${x * 16}deg`);
    el.style.setProperty('--mx', `${(x + 0.5) * 100}%`);
    el.style.setProperty('--my', `${(y + 0.5) * 100}%`);
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  const accent = index % 3 === 1;

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="group relative overflow-hidden rounded-[22px] border border-white/10 bg-ink-700/80 p-6 backdrop-blur-2xl transition-[transform,border-color,box-shadow] duration-300 ease-out hover:border-lime/45 hover:shadow-[0_0_40px_-14px_#9ef01a]"
      style={{
        transform: 'perspective(800px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg))',
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(260px circle at var(--mx,50%) var(--my,0%), rgba(158,240,26,.16), transparent 70%)',
        }}
      />
      <div
        className={`mb-4 grid h-[46px] w-[46px] place-items-center rounded-2xl font-display text-sm font-bold ${
          accent
            ? 'bg-white/5 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,.28)]'
            : 'bg-lime/10 text-lime shadow-[inset_0_0_0_1px_rgba(158,240,26,.3)]'
        }`}
      >
        {ico}
      </div>
      <h3 className="mb-1.5 font-display text-xl font-medium">{name}</h3>
      <p className="m-0 text-[0.95rem] leading-relaxed text-white/65">{desc}</p>
    </div>
  );
}

function CardSkeleton() {
  return (
    <div className="h-[172px] animate-pulse rounded-[22px] border border-white/10 bg-ink-700/60" />
  );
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
    <section id="categories" className="mx-auto max-w-[1180px] px-5 py-24 md:py-28">
      <h2 className="font-display text-[clamp(1.7rem,1.2rem+2vw,2.9rem)] font-bold leading-[1.1] tracking-[-0.02em]">
        Pick your corner of tech
      </h2>
      <p className="mb-10 mt-3.5 max-w-[36em] text-white/65">Eight fields, one community. Move your pointer over a card.</p>
      {error ? (
        <p className="rounded-2xl border border-red-500/40 bg-red-500/10 px-5 py-4 text-sm text-red-300">{error}</p>
      ) : (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-4">
          {categories === null
            ? Array.from({ length: 8 }, (_, i) => <CardSkeleton key={i} />)
            : categories.map((c, i) => <TiltCard key={c.slug} ico={c.icon} name={c.name} desc={c.description} index={i} />)}
        </div>
      )}
    </section>
  );
}
