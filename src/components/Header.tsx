import { useEffect, useState } from 'react';

const links = [
  { href: '#categories', label: 'Categories' },
  { href: '#how', label: 'How it works' },
  { href: '#assistant', label: 'AI Assistant' },
  { href: '#soon', label: 'Contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-20 pt-[env(safe-area-inset-top,0px)] backdrop-blur-md transition-colors duration-300 ${
        scrolled ? 'bg-ink-950/85' : 'bg-gradient-to-b from-ink-950/85 to-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-[1180px] items-center justify-between gap-4 px-5">
        <a href="#top" className="flex items-center gap-2.5 font-display text-[19px] font-bold tracking-[0.08em]" aria-label="TECHSOLVE home">
          <svg width="30" height="30" viewBox="0 0 30 30" fill="none" stroke="#9ef01a" strokeWidth="1.8" aria-hidden="true">
            <path d="M15 2.5l11 6.3v12.4L15 27.5 4 21.2V8.8z" />
            <path d="M15 9l5.5 3.2v6.4L15 21.8l-5.5-3.2v-6.4z" stroke="#ffffff" />
          </svg>
          TECHSOLVE
        </a>
        <div className="hidden gap-1.5 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3.5 py-1.5 text-sm font-medium text-white/65 transition-colors duration-300 hover:bg-white/5 hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </div>
        <a href="#assistant" className="btn btn-hero px-4 py-2 text-sm hover:shadow-[0_0_36px_-2px_rgba(255,255,255,0.85)] md:px-6 md:py-2.5 md:text-[15px]">
          Ask TechSolve
        </a>
      </nav>
    </header>
  );
}
