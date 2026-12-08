import { Menu, X, Sun, Moon, ArrowDownToLine } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../translations';

interface HeaderProps {
  activeSection: string;
  onNavigateSection: (sectionId: string) => void;
}

const languages: { code: Language; label: string }[] = [
  { code: 'uz', label: 'UZ' },
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
];

export function Header({ activeSection, onNavigateSection }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const navItems = [
    { id: 'about', label: t('header.about') },
    { id: 'skills', label: t('header.skills') },
    { id: 'experience', label: t('header.experience') },
    { id: 'projects', label: t('header.projects') },
    { id: 'blog', label: t('header.blog') },
    { id: 'contact', label: t('header.contact') },
  ];

  const handleNavClick = (id: string) => {
    onNavigateSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/90 dark:bg-[#0c0c0e]/85 backdrop-blur-md border-b border-zinc-200/90 dark:border-zinc-800/80 shadow-[0_1px_3px_rgba(15,23,42,0.04)] dark:shadow-none">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Minimal Brand Name */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2.5 text-left cursor-pointer group"
        >
          <img
            src="/images/hero_main.jpg"
            alt="Azizbek Jo'rayev"
            className="w-8 h-8 rounded-full object-cover border border-zinc-200 dark:border-zinc-700"
          />
          <span className="font-display font-semibold text-base tracking-tight text-zinc-900 dark:text-zinc-100">
            Azizbek Jo&apos;rayev
          </span>
        </button>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-sm transition-colors cursor-pointer ${
                  isActive
                    ? 'text-zinc-950 dark:text-white font-medium'
                    : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          {/* Language switcher */}
          <div className="flex items-center bg-zinc-100/90 dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-800 rounded-lg p-0.5 text-xs font-mono">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setLanguage(lang.code)}
                className={`px-2 py-1 rounded-md transition-colors cursor-pointer ${
                  language === lang.code
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 font-medium'
                    : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>

          {/* Theme Toggle */}
          {mounted && (
            <button
              aria-label="Toggle theme"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun size={16} strokeWidth={1.75} /> : <Moon size={16} strokeWidth={1.75} />}
            </button>
          )}

          {/* CV Download */}
          <a
            href="/cv.pdf"
            download
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
          >
            <ArrowDownToLine size={14} strokeWidth={1.75} />
            <span>CV</span>
          </a>

          {/* Primary Contact CTA */}
          <button
            onClick={() => handleNavClick('contact')}
            className="px-4 py-1.5 rounded-lg text-sm font-medium bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 hover:opacity-90 transition-opacity cursor-pointer"
          >
            {t('header.hireMe')}
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2">
          {mounted && (
            <button
              aria-label="Toggle theme"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="md:hidden p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 cursor-pointer"
            >
              {theme === 'dark' ? <Sun size={17} strokeWidth={1.75} /> : <Moon size={17} strokeWidth={1.75} />}
            </button>
          )}
          <button
            aria-label="Toggle menu"
            className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 cursor-pointer"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={18} strokeWidth={1.75} /> : <Menu size={18} strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0c0c0e] px-4 py-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-colors cursor-pointer ${
                activeSection === item.id
                  ? 'bg-zinc-100 dark:bg-zinc-900 text-zinc-950 dark:text-white font-medium'
                  : 'text-zinc-600 dark:text-zinc-400'
              }`}
            >
              {item.label}
            </button>
          ))}

          <div className="flex items-center justify-between pt-3 mt-2 border-t border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center border border-zinc-200 dark:border-zinc-800 rounded-lg p-0.5 text-xs font-mono">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setLanguage(lang.code)}
                  className={`px-2.5 py-1 rounded-md cursor-pointer ${
                    language === lang.code
                      ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 font-medium'
                      : 'text-zinc-500 dark:text-zinc-400'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>

            <a
              href="/cv.pdf"
              download
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 text-xs font-medium"
            >
              <ArrowDownToLine size={14} strokeWidth={1.75} />
              {t('hero.downloadCV')}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
