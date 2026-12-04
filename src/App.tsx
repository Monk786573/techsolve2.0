import SceneBackground from '@/components/SceneBackground';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Categories from '@/components/Categories';
import HowItWorks from '@/components/HowItWorks';
import Assistant from '@/components/Assistant';
import ComingSoon from '@/components/ComingSoon';

export default function App() {
  return (
    <div className="relative min-h-screen">
      <SceneBackground />
      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <Categories />
          <HowItWorks />
          <Assistant />
          <ComingSoon />
        </main>
        <footer className="border-t border-white/10 bg-ink-950/70 px-5 py-7 text-center text-sm text-white/65">
          © 2026 TECHSOLVE. Prototype preview; sample content only.
        </footer>
      </div>
    </div>
  );
}
