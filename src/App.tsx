import Header from '@/components/Header';
import Hero from '@/components/Hero';
import HeroVideo from '@/components/HeroVideo';
import Categories from '@/components/Categories';
import HowItWorks from '@/components/HowItWorks';
import Assistant from '@/components/Assistant';
import ComingSoon from '@/components/ComingSoon';

export default function App() {
  return (
    <div className="relative min-h-screen bg-stage">
      <HeroVideo />
      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <Categories />
          <HowItWorks />
          <Assistant />
          <ComingSoon />
        </main>
        <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-strip">
          © 2026 TECHSOLVE. Prototype preview; sample content only.
        </footer>
      </div>
    </div>
  );
}
