import { useMemo, useState } from 'react';
import { ChevronDown, RotateCcw, Search, X } from 'lucide-react';
import { FaqCategory, Language } from '../types/mazaya';
import { FAQ_CATEGORIES, FAQS, UI_COPY } from '../data/content';
import { countFaqsByCategory, filterFaqs } from '../utils/filters';

interface FaqSectionProps {
  lang: Language;
}

export function FaqSection({ lang }: FaqSectionProps) {
  const copy = UI_COPY[lang];
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<FaqCategory>('all');
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  const counts = useMemo(() => countFaqsByCategory(FAQS), []);
  const filteredFaqs = useMemo(() => filterFaqs(FAQS, query, category, lang), [query, category, lang]);

  const handleReset = () => {
    setQuery('');
    setCategory('all');
  };

  return (
    <section
      id="faq"
      className="py-16 md:py-24 bg-[#ECEFEE] dark:bg-[#121614] border-y border-[#DCE0DD] dark:border-[#222A26] scroll-mt-16"
    >
      <div className="max-w-[960px] mx-auto px-5 md:px-10">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-[13px] font-medium text-[#1F4E43] dark:text-[#69BDAA]">{copy.faq.eyebrow}</p>
          <h2
            className="mt-2 font-display font-semibold tracking-[-0.02em] leading-[1.12] text-[#121413] dark:text-[#F4F6F4] text-balance"
            style={{ fontSize: 'clamp(2rem, 3.2vw, 3rem)' }}
          >
            {copy.faq.title}
          </h2>
          <p className="mt-3 text-[15px] leading-[1.65] text-[#525A56] dark:text-[#A5B0AA]">{copy.faq.subtitle}</p>
        </div>

        {/* Search Input & Category Tabs */}
        <div className="mt-10 space-y-5">
          <div className="relative">
            <label htmlFor="faq-search-input" className="sr-only">
              {copy.faq.searchPlaceholder}
            </label>
            <Search
              className="w-4 h-4 text-[#5E6662] dark:text-[#96A19B] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="faq-search-input"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={copy.faq.searchPlaceholder}
              className="w-full pl-11 pr-11 py-3.5 text-[14px] bg-[#FFFFFF] dark:bg-[#171D1A] text-[#121413] dark:text-[#F1F3F1] placeholder:text-[#6E7672] dark:placeholder:text-[#7D8982] border border-[#D3D8D5] dark:border-[#2B3530] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F4E43] dark:focus:ring-[#4CA68E] transition-shadow"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={copy.faq.clearSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 inline-flex items-center justify-center rounded-md text-[#5A625E] dark:text-[#9CA7A1] hover:bg-[#EFF2F0] dark:hover:bg-[#222B26] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label={lang === 'id' ? 'Kategori FAQ' : 'FAQ Categories'}>
              {FAQ_CATEGORIES.map((cat) => {
                const active = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(cat.id)}
                    className={`px-3.5 py-2 text-[13px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4E43] ${
                      active
                        ? 'bg-[#1F4E43] text-white dark:bg-[#2F7866]'
                        : 'bg-[#FFFFFF] dark:bg-[#171D1A] border border-[#DCE0DD] dark:border-[#27302B] text-[#4C5450] dark:text-[#A5B0AA] hover:text-[#121413] dark:hover:text-white'
                    }`}
                  >
                    {cat.label[lang]} ({counts[cat.id]})
                  </button>
                );
              })}
            </div>

            <p className="text-[13px] text-[#5B635F] dark:text-[#98A39D] tabular-nums" aria-live="polite">
              {copy.faq.showingPrefix} {filteredFaqs.length} {copy.faq.resultsUnit}
            </p>
          </div>
        </div>

        {/* FAQ Accordion List */}
        {filteredFaqs.length === 0 ? (
          <div className="mt-8 py-14 px-6 text-center bg-[#FFFFFF] dark:bg-[#171D1A] border border-[#DCE0DD] dark:border-[#27302B] rounded-xl">
            <p className="font-display text-[26px] font-semibold text-[#121413] dark:text-[#F4F6F4]">
              {copy.faq.emptyTitle}
            </p>
            <p className="mt-2 text-[14px] text-[#525A56] dark:text-[#A5B0AA]">{copy.faq.emptyDesc}</p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-semibold text-white bg-[#1F4E43] hover:bg-[#163A31] dark:bg-[#2F7866] rounded-md transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{copy.faq.resetButton}</span>
            </button>
          </div>
        ) : (
          <div className="mt-8 bg-[#FFFFFF] dark:bg-[#171D1A] border border-[#DCE0DD] dark:border-[#27302B] rounded-xl divide-y divide-[#E6EAE7] dark:divide-[#252E29]">
            {filteredFaqs.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="px-5 sm:px-7">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="w-full py-5 flex items-start justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1F4E43] rounded-sm"
                    >
                      <div className="space-y-1">
                        <span className="block text-[12px] font-medium text-[#1F4E43] dark:text-[#6CC2AC]">
                          {item.categoryLabel[lang]}
                        </span>
                        <span className="block text-[16px] font-semibold leading-snug text-[#121413] dark:text-[#F4F6F4]">
                          {item.question[lang]}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-[#5A625E] dark:text-[#9CA7A1] shrink-0 mt-5 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#1F4E43] dark:text-[#6CC2AC]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <div
                    id={`faq-panel-${item.id}`}
                    role="region"
                    className="accordion-content"
                    data-open={isOpen ? 'true' : 'false'}
                  >
                    <div className="accordion-inner">
                      <p className="pb-6 pr-8 text-[14px] leading-[1.7] text-[#4C5450] dark:text-[#B1BAB5]">
                        {item.answer[lang]}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
