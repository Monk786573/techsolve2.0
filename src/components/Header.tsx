import { useEffect, useState } from 'react';

const links = [
  { href: '#categories', label: 'Categories' },
  { href: '#how', label: 'How it works' },
  { href: '#assistant', label: 'AI Assistant' },
  { href: '#soon', label: 'Contact' },
];

function BrandMark() {
  return (
    <svg width="26" height="40" viewBox="0 0 31.5 48.5" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="bg1" x1="8" y1="0" x2="34.1" y2="28.9" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#9e9e9e" />
          <stop offset=".28" stopColor="#a6a6a6" />
          <stop offset=".34" stopColor="#a3a3a3" />
          <stop offset=".40" stopColor="#3a3a3a" />
          <stop offset=".55" stopColor="#414141" />
          <stop offset=".60" stopColor="#7a7a7a" />
          <stop offset=".68" stopColor="#8e8e8e" />
          <stop offset=".80" stopColor="#a9a9a9" />
          <stop offset=".95" stopColor="#c4c4c4" />
          <stop offset="1" stopColor="#cccccc" />
        </linearGradient>
      </defs>
      <path d="M21.5 0 L21.5 19.5 L31.5 19.5 L31.5 29 L10 48.5 L10 28.5 L0.5 28.5 L0.5 18.5 Z" fill="url(#bg1)" />
      <rect x="0.5" y="18.5" width="9" height="10" fill="#fdfdfd" />
      <rect x="22" y="19.5" width="9.5" height="9.5" fill="#fdfdfd" />
    </svg>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > window.innerHeight * 1.1) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 pt-[env(safe-area-inset-top,0px)]">
      <nav className="relative mx-auto flex h-20 max-w-[1400px] items-center justify-between px-6 md:px-12">
        <a href="#top" aria-label="TECHSOLVE home" className="flex items-center">
          <BrandMark />
        </a>

        <div className="hidden gap-8 text-[15px] md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-navgray transition-colors duration-300 hover:text-white">
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a href="#assistant" className="pill px-6 py-2.5 text-[15px]">
            <span>Ask TechSolve</span>
          </a>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/[0.06] backdrop-blur-md md:hidden"
          >
            <span className="relative block h-3 w-4">
              <i
                className="absolute left-0 block h-[1.5px] w-full bg-white transition-all duration-300"
                style={{ top: open ? '50%' : '2px', transform: open ? 'rotate(45deg)' : 'none' }}
              />
              <i
                className="absolute left-0 block h-[1.5px] w-full bg-white transition-all duration-300"
                style={{ top: open ? '50%' : '9px', transform: open ? 'rotate(-45deg)' : 'none' }}
              />
            </span>
          </button>
        </div>
      </nav>

      {/* mobile overlay menu */}
      <div
        aria-hidden={!open}
        className={`fixed inset-0 z-30 flex items-center justify-center bg-gradient-to-b from-stage/95 via-stage/90 to-stage transition-all duration-[420ms] backdrop-blur-xl md:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <div className="flex flex-col items-center gap-8">
          <p className="text-xs uppercase tracking-[0.3em] text-strip">Menu</p>
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-2xl font-medium text-ink transition-all"
              style={{
                opacity: open ? 1 : 0,
                transform: open ? 'none' : 'translateY(14px)',
                transition: `all .5s var(--ease) ${0.1 + i * 0.06}s`,
              }}
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
