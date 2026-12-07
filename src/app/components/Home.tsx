import { Hero } from './Hero';
import { About } from './About';
import { Services } from './Services';
import { Projects } from './Projects';
import { BlogList } from './BlogList';
import { Contact } from './Contact';
import { useLanguage } from '../context/LanguageContext';

interface HomeProps {
  onNavigateSection: (sectionId: string) => void;
}

const statsData = [
  { value: '5+', key: 'experience' },
  { value: '74+', key: 'projects' },
  { value: '45+', key: 'clients' },
  { value: '6+', key: 'certificates' },
];

export function Home({ onNavigateSection }: HomeProps) {
  const { t } = useLanguage();

  return (
    <div>
      <Hero onNavigateSection={onNavigateSection} />

      {/* Clean Typographic Stats Strip */}
      <section className="border-b border-zinc-200 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-[#0f0f12]/50 backdrop-blur-[2px]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-zinc-200 dark:divide-zinc-800">
            {statsData.map((stat) => (
              <div key={stat.key} className="py-7 md:px-6 first:pl-0">
                <div className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                  {t(`stats.${stat.key}`)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <About />
      <Services />
      <Projects />
      <BlogList />
      <Contact />
    </div>
  );
}
