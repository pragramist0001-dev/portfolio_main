import { ArrowRight, ArrowUpRight, ArrowDownToLine } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface HeroProps {
  onNavigateSection: (sectionId: string) => void;
}

const socialLinks = [
  { name: 'GitHub', href: 'https://github.com/pragramist0001-dev' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/azizbek-jo-rayev-2b3779384' },
  { name: 'Telegram', href: 'https://t.me/w_CoDe_w' },
  { name: 'Instagram', href: 'https://www.instagram.com/jorayevv.azizbek?igsh=bzEyM2ZwN2JzMXV2' },
];

export function Hero({ onNavigateSection }: HeroProps) {
  const { t } = useLanguage();

  return (
    <section id="home" className="py-16 md:py-24 border-b border-zinc-200 dark:border-zinc-800/80">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Clean Editorial CV Intro */}
          <div className="lg:col-span-7 space-y-6">
            {/* Status Line */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 dark:bg-zinc-900/80 border border-zinc-200/90 dark:border-zinc-800 shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:shadow-none text-xs font-mono text-zinc-700 dark:text-zinc-300">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>{t('hero.locationShort')}</span>
              <span className="text-zinc-300 dark:text-zinc-700">/</span>
              <span>{t('hero.badge')}</span>
            </div>

            {/* Name & Role */}
            <div className="space-y-3">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-zinc-950 dark:text-white leading-[1.08]">
                {t('hero.name')}
              </h1>
              <p className="text-lg sm:text-xl font-medium text-zinc-700 dark:text-zinc-300">
                {t('hero.title')}
              </p>
            </div>

            {/* Bio */}
            <p className="text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-xl">
              {t('hero.subtitle')}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={() => onNavigateSection('contact')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer"
              >
                <span>{t('hero.getInTouch')}</span>
                <ArrowRight size={16} strokeWidth={1.75} />
              </button>

              <a
                href="/cv.pdf"
                download
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white dark:bg-transparent border border-zinc-300/90 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 text-sm font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900 shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:shadow-none transition-colors"
              >
                <ArrowDownToLine size={16} strokeWidth={1.75} />
                <span>{t('hero.downloadCV')}</span>
              </a>

              <button
                onClick={() => onNavigateSection('projects')}
                className="px-4 py-2.5 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer"
              >
                {t('hero.viewProjects')}
              </button>
            </div>

            {/* Clean Text Social Links */}
            <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800/80 flex flex-wrap items-center gap-x-6 gap-y-2">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors"
                >
                  <span>{social.name}</span>
                  <ArrowUpRight size={14} strokeWidth={1.75} className="text-zinc-400" />
                </a>
              ))}
            </div>
          </div>

          {/* Right: Clean Sharp-Framed Portrait */}
          <div className="lg:col-span-5">
            <div className="max-w-[380px] mx-auto lg:ml-auto lg:mr-0">
              <div className="rounded-2xl overflow-hidden border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-1.5 shadow-[0_14px_34px_rgba(15,23,42,0.08)] dark:shadow-none">
                <img
                  src="/images/hero_main.jpg"
                  alt="Azizbek Jo'rayev"
                  className="w-full aspect-[4/4.5] rounded-xl object-cover object-center"
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-xs font-mono text-zinc-500 dark:text-zinc-400 px-1">
                <span>React · TypeScript · Node.js · Python · Docker</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
