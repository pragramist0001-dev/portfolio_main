import { useLanguage } from '../context/LanguageContext';

const serviceItems = [
  { key: 'web', num: '01' },
  { key: 'backend', num: '02' },
  { key: 'devops', num: '03' },
  { key: 'mobile', num: '04' },
  { key: 'mentoring', num: '05' },
  { key: 'freelance', num: '06' },
];

export function Services() {
  const { t } = useLanguage();

  return (
    <section id="services" className="py-16 md:py-20 border-b border-zinc-200 dark:border-zinc-800/80">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-2">
            {t('services.badge')}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white mb-2">
            {t('services.title')}
          </h2>
          <p className="text-base text-zinc-600 dark:text-zinc-400">
            {t('services.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 border-t border-l border-zinc-200/90 dark:border-zinc-800 rounded-xl overflow-hidden shadow-[0_2px_8px_rgba(15,23,42,0.04)] dark:shadow-none">
          {serviceItems.map((service) => (
            <div
              key={service.key}
              className="p-6 border-r border-b border-zinc-200/90 dark:border-zinc-800 bg-white/95 dark:bg-[#0f0f12]/80 backdrop-blur-xs flex flex-col justify-between gap-4"
            >
              <div>
                <div className="font-mono text-xs text-zinc-400 dark:text-zinc-500 mb-3">
                  {service.num}
                </div>
                <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-white mb-2">
                  {t(`services.${service.key}.title`)}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {t(`services.${service.key}.desc`)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
