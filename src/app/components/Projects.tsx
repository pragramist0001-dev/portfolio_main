import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { projects, Project } from '../data/projectsData';

type FilterCategory = 'all' | 'fullstack' | 'frontend' | 'ecommerce';

export function Projects() {
  const { t, language } = useLanguage();
  const [filter, setFilter] = useState<FilterCategory>('all');

  const currentProjects: Project[] = projects[language] || projects.uz;

  const filteredProjects =
    filter === 'all'
      ? currentProjects
      : currentProjects.filter((p) => p.category === filter);

  const filters: { id: FilterCategory; label: string }[] = [
    { id: 'all', label: t('projects.filterAll') },
    { id: 'fullstack', label: t('projects.filterFullstack') },
    { id: 'frontend', label: t('projects.filterFrontend') },
    { id: 'ecommerce', label: t('projects.filterEcommerce') },
  ];

  return (
    <section id="projects" className="py-16 md:py-20 border-b border-zinc-200 dark:border-zinc-800/80">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-2">
              {t('projects.badge')}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white mb-2">
              {t('projects.title')}
            </h2>
            <p className="text-base text-zinc-600 dark:text-zinc-400">
              {t('projects.subtitle')}
            </p>
          </div>

          {/* Clean Tab Filter */}
          <div className="inline-flex flex-wrap p-1 rounded-lg border border-zinc-200/90 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900 shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:shadow-none self-start">
            {filters.map((item) => (
              <button
                key={item.id}
                onClick={() => setFilter(item.id)}
                className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  filter === item.id
                    ? 'bg-zinc-900 text-white dark:bg-zinc-800 dark:text-white shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group rounded-xl overflow-hidden border border-zinc-200/90 dark:border-zinc-800 bg-white/95 dark:bg-[#111114]/85 backdrop-blur-xs shadow-[0_2px_8px_rgba(15,23,42,0.04)] dark:shadow-none hover:shadow-[0_8px_24px_rgba(15,23,42,0.08)] hover:border-zinc-300 dark:hover:border-zinc-600 transition-all flex flex-col"
            >
              <div className="aspect-video overflow-hidden bg-zinc-100 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-5">
                <div>
                  <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs font-mono"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-zinc-200 dark:border-zinc-800/80 text-xs font-medium">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors"
                  >
                    <span>{t('projects.code')}</span>
                    <ArrowUpRight size={13} strokeWidth={1.75} />
                  </a>

                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-zinc-950 dark:text-white hover:underline"
                    >
                      <span>{t('projects.demo')}</span>
                      <ArrowUpRight size={13} strokeWidth={1.75} />
                    </a>
                  ) : (
                    <span className="text-zinc-400 dark:text-zinc-500 font-mono">
                      {t('projects.noDemo')}
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
