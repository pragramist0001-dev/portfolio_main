import { useState, useEffect } from 'react';
import { ThemeProvider } from 'next-themes';
import { LanguageProvider } from './context/LanguageContext';
import { Header } from './components/Header';
import { Home } from './components/Home';
import { Footer } from './components/Footer';
import { Toaster } from './components/ui/sonner';
import { ConstellationBackground } from './components/ui/ConstellationBackground';
import { Loader } from './components/ui/loader';

const SECTION_IDS = ['home', 'about', 'skills', 'experience', 'projects', 'blog', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 120;
      for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
        const id = SECTION_IDS[i];
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigateSection = (sectionId: string) => {
    setActiveSection(sectionId);
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <LanguageProvider>
        <div className="min-h-screen flex flex-col relative font-sans bg-[#F4F5F7] text-zinc-900 dark:bg-[#0c0c0e] dark:text-zinc-100">
          <Loader />
          <ConstellationBackground />

          <Header activeSection={activeSection} onNavigateSection={handleNavigateSection} />

          <main className="relative z-10 flex-grow">
            <Home onNavigateSection={handleNavigateSection} />
          </main>

          <div className="relative z-10">
            <Footer onNavigateSection={handleNavigateSection} />
          </div>
          <Toaster position="bottom-right" />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}
