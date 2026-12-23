import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, Check, X } from 'lucide-react';
import { ArticleCategory, ArticleItem, Language } from '../types/mazaya';
import { ARTICLE_CATEGORIES, ARTICLES, SERVICES, UI_COPY } from '../data/content';
import { filterArticles } from '../utils/filters';
import { SafeImage } from './SafeImage';

interface ArticlesSectionProps {
  lang: Language;
  onBookRelatedService: (serviceId: string) => void;
}

export function ArticlesSection({ lang, onBookRelatedService }: ArticlesSectionProps) {
  const copy = UI_COPY[lang];
  const [category, setCategory] = useState<ArticleCategory>('all');
  const [activeArticle, setActiveArticle] = useState<ArticleItem | null>(null);

  const visibleArticles = filterArticles(ARTICLES, category);

  useEffect(() => {
    if (!activeArticle) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveArticle(null);
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeArticle]);

  const relatedService = activeArticle
    ? SERVICES.find((s) => s.id === activeArticle.relatedServiceId)
    : undefined;

  return (
    <section id="articles" className="py-16 md:py-24 scroll-mt-16">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DCE0DD] dark:border-[#242C28]">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#1F4E43] dark:text-[#69BDAA]">{copy.articles.eyebrow}</p>
            <h2
              className="mt-2 font-display font-semibold tracking-[-0.02em] leading-[1.12] text-[#121413] dark:text-[#F4F6F4] text-balance"
              style={{ fontSize: 'clamp(2rem, 3.2vw, 3rem)' }}
            >
              {copy.articles.title}
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#525A56] dark:text-[#A5B0AA]">
              {copy.articles.subtitle}
            </p>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label={lang === 'id' ? 'Kategori Artikel' : 'Article Categories'}>
            {ARTICLE_CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat.id)}
                  className={`px-3.5 py-2 text-[13px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4E43] ${
                    active
                      ? 'bg-[#1F4E43] text-white dark:bg-[#2F7866]'
                      : 'bg-[#E9ECEA] dark:bg-[#19201D] text-[#4C5450] dark:text-[#A5B0AA] hover:text-[#121413] dark:hover:text-white'
                  }`}
                >
                  {cat.label[lang]}
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-5 text-[13px] text-[#5B635F] dark:text-[#98A39D] tabular-nums">
          {copy.articles.showingPrefix} {visibleArticles.length} {copy.articles.articlesUnit}
        </p>

        {/* Lead Featured Articles (Top 3 when showing All) + Refined Editorial Grid for remaining */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleArticles.map((article, idx) => {
            const isFeaturedLead = category === 'all' && idx === 0 && Boolean(article.image);
            const showCardImage = Boolean(article.image);

            return (
              <article
                key={article.id}
                data-testid="article-card"
                className={`${
                  isFeaturedLead ? 'md:col-span-2 lg:col-span-2' : ''
                } flex flex-col justify-between bg-[#FFFFFF] dark:bg-[#151A18] border border-[#DCE0DD] dark:border-[#242C28] rounded-xl overflow-hidden transition-transform duration-200 hover:-translate-y-0.5`}
              >
                <div>
                  {showCardImage ? (
                    <div className={isFeaturedLead ? 'aspect-[16/9] lg:aspect-[21/10] w-full' : 'aspect-[16/10] w-full'}>
                      <SafeImage
                        src={article.image}
                        alt={article.imageAlt[lang]}
                        containerClassName="w-full h-full"
                        className="w-full h-full object-cover"
                        fallbackLabel={article.categoryLabel[lang]}
                      />
                    </div>
                  ) : null}

                  <div className="p-6">
                    {/* Unboxed Metadata with typographic separators */}
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-[#5B635F] dark:text-[#9BA6A0]">
                      <span className="font-semibold text-[#9C7A3C] dark:text-[#C9A86A] tabular-nums">{article.number}.</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-[#1F4E43] dark:text-[#6CC2AC]">{article.categoryLabel[lang]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.date[lang]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime[lang]}</span>
                    </div>

                    <h3
                      className={`mt-3 font-display font-semibold tracking-tight text-[#121413] dark:text-[#F4F6F4] leading-[1.2] ${
                        isFeaturedLead ? 'text-[28px] sm:text-[32px]' : 'text-[23px]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveArticle(article)}
                        className="text-left hover:text-[#1F4E43] dark:hover:text-[#6CC2AC] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4E43] rounded-sm"
                      >
                        {article.title[lang]}
                      </button>
                    </h3>

                    <p className="mt-3 text-[14px] leading-[1.65] text-[#4F5753] dark:text-[#A9B3AD]">
                      {article.excerpt[lang]}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 flex items-center justify-between gap-4 border-t border-[#EDF0EE] dark:border-[#212824]">
                  <span className="text-[12px] text-[#5B635F] dark:text-[#95A09A]">
                    {article.author === 'Redaksi Mazaya' && lang === 'en' ? 'Mazaya Editorial' : article.author}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1F4E43] dark:text-[#6CC2AC] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{copy.articles.readMore}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Accessible Reading Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-[#FFFFFF] dark:bg-[#151A18] border border-[#DCE0DD] dark:border-[#28312C] rounded-2xl shadow-2xl animate-modal-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#FFFFFF]/95 dark:bg-[#151A18]/95 backdrop-blur-sm border-b border-[#E6EAE7] dark:border-[#242C28]">
              <div className="flex items-center gap-2 text-[12px] text-[#5B635F] dark:text-[#9BA6A0]">
                <BookOpen className="w-3.5 h-3.5 text-[#1F4E43] dark:text-[#6CC2AC]" aria-hidden="true" />
                <span>{activeArticle.categoryLabel[lang]}</span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.readTime[lang]}</span>
              </div>

              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label={copy.articles.close}
                className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#DCE0DD] dark:border-[#2B3530] text-[#121413] dark:text-[#F1F3F1] hover:bg-[#EFF2F0] dark:hover:bg-[#1F2723] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {activeArticle.image && (
              <div className="aspect-[16/9] w-full">
                <SafeImage
                  src={activeArticle.image}
                  alt={activeArticle.imageAlt[lang]}
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#5B635F] dark:text-[#9BA6A0]">
                <span>
                  {activeArticle.author === 'Redaksi Mazaya' && lang === 'en'
                    ? 'Mazaya Editorial'
                    : activeArticle.author}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.date[lang]}</span>
              </div>

              <h3
                id="article-modal-title"
                className="mt-3 font-display text-[30px] sm:text-[34px] font-semibold leading-[1.15] tracking-tight text-[#121413] dark:text-[#F4F6F4]"
              >
                {activeArticle.title[lang]}
              </h3>

              <div className="mt-6 space-y-4 text-[15px] leading-[1.78] text-[#353C38] dark:text-[#CDD6D1]">
                {activeArticle.content[lang].map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 p-5 rounded-xl bg-[#F3F5F4] dark:bg-[#1C2320] border border-[#DCE0DD] dark:border-[#29322D]">
                <h4 className="text-[13px] font-semibold text-[#121413] dark:text-[#F1F3F1]">
                  {copy.articles.takeawaysTitle}
                </h4>
                <ul className="mt-3 space-y-2">
                  {activeArticle.takeaways[lang].map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-[14px] text-[#404743] dark:text-[#C0C9C4]">
                      <Check className="w-4 h-4 text-[#1F4E43] dark:text-[#66BDA6] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E6EAE7] dark:border-[#242C28] flex flex-wrap items-center justify-between gap-4">
                {relatedService ? (
                  <button
                    type="button"
                    onClick={() => {
                      const targetId = relatedService.id;
                      setActiveArticle(null);
                      onBookRelatedService(targetId);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-3 text-[13px] font-semibold text-white bg-[#1F4E43] hover:bg-[#163A31] dark:bg-[#2F7866] dark:hover:bg-[#3A8C78] rounded-md transition-colors cursor-pointer"
                  >
                    <span>
                      {copy.articles.bookRelated}: {relatedService.name[lang]}
                    </span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                ) : null}

                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="text-[13px] font-semibold text-[#525A56] dark:text-[#A5B0AA] hover:text-[#121413] dark:hover:text-white cursor-pointer"
                >
                  {copy.articles.close}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
