import { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { blogPosts } from '../data/blogData';
import { useLanguage } from '../context/LanguageContext';

export function BlogList() {
  const { t, language } = useLanguage();
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);

  const currentPosts = blogPosts[language] || blogPosts.en;
  const activePost = selectedPostId
    ? currentPosts.find((p) => p.id === selectedPostId) ?? null
    : null;

  return (
    <section id="blog" className="py-16 md:py-20 border-b border-zinc-200 dark:border-zinc-800/80">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-2">
            {t('blog.badge')}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white mb-2">
            {t('blog.title')}
          </h2>
          <p className="text-base text-zinc-600 dark:text-zinc-400">
            {t('blog.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentPosts.map((post) => (
            <article
              key={post.id}
              className="group rounded-xl overflow-hidden border border-zinc-200/90 dark:border-zinc-800 bg-white/95 dark:bg-[#111114]/85 backdrop-blur-xs shadow-[0_2px_8px_rgba(15,23,42,0.04)] dark:shadow-none hover:shadow-[0_8px_24px_rgba(15,23,42,0.08)] hover:border-zinc-300 dark:hover:border-zinc-600 transition-all flex flex-col"
            >
              <div className="aspect-video overflow-hidden bg-zinc-100 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 dark:text-zinc-400 mb-2.5">
                    <span>{new Date(post.date).toLocaleDateString()}</span>
                    <span>·</span>
                    <span>{post.readTime}</span>
                  </div>

                  <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-white mb-2 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800/80 flex items-center justify-between">
                  <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                    {post.category}
                  </span>
                  <button
                    onClick={() => setSelectedPostId(post.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-950 dark:text-white hover:underline cursor-pointer"
                  >
                    <span>{t('blog.readMore')}</span>
                    <ArrowRight size={13} strokeWidth={1.75} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Clean Article Reader Modal */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setSelectedPostId(null)}
        >
          <article
            className="relative max-w-3xl w-full max-h-[90vh] overflow-y-auto rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-5">
              <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                {activePost.category} · {new Date(activePost.date).toLocaleDateString()} · {activePost.readTime}
              </span>
              <button
                onClick={() => setSelectedPostId(null)}
                aria-label={t('blog.backToList')}
                className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-white mb-6">
              {activePost.title}
            </h2>

            <div className="aspect-video overflow-hidden rounded-lg mb-6 bg-zinc-100 dark:bg-zinc-800">
              <img
                src={activePost.image}
                alt={activePost.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div
              className="prose prose-zinc dark:prose-invert max-w-none text-zinc-700 dark:text-zinc-300 leading-relaxed space-y-4 mb-8"
              dangerouslySetInnerHTML={{ __html: activePost.content }}
            />

            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-zinc-200 dark:border-zinc-800">
              <div className="flex flex-wrap items-center gap-1.5">
                {activePost.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-xs font-mono text-zinc-700 dark:text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <button
                onClick={() => setSelectedPostId(null)}
                className="px-4 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
              >
                {t('blog.backToList')}
              </button>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
