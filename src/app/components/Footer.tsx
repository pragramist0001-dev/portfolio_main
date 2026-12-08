import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
}

const socials = [
  { name: 'GitHub', href: 'https://github.com/pragramist0001-dev' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/azizbek-jo-rayev-2b3779384' },
  { name: 'Telegram', href: 'https://t.me/w_CoDe_w' },
  { name: 'Instagram', href: 'https://www.instagram.com/jorayevv.azizbek?igsh=bzEyM2ZwN2JzMXV2' },
];

export function Footer({ onNavigateSection }: FooterProps) {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-zinc-200/90 dark:border-zinc-800/80 bg-white/75 dark:bg-transparent backdrop-blur-xs py-10">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-zinc-200 dark:border-zinc-800/80">
          <div>
            <div className="font-display font-semibold text-base text-zinc-950 dark:text-white">
              Azizbek Jo&apos;rayev
            </div>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 max-w-md">
              {t('footer.description')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                <span>{s.name}</span>
                <ArrowUpRight size={13} strokeWidth={1.75} className="text-zinc-400" />
              </a>
            ))}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500 dark:text-zinc-400">
          <p>
            &copy; {new Date().getFullYear()} Azizbek Jo&apos;rayev. {t('footer.rights')}
          </p>
          <button
            onClick={() => onNavigateSection('home')}
            className="inline-flex items-center gap-1 hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer"
          >
            <span>{t('footer.backToTop')}</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
}
