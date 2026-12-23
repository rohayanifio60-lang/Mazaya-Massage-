import { ArrowRight, Check } from 'lucide-react';
import { DurationMinutes, Language, ServiceItem } from '../types/mazaya';
import { SERVICES, UI_COPY } from '../data/content';
import { SafeImage } from './SafeImage';

interface ServicesSectionProps {
  lang: Language;
  selectedDuration: DurationMinutes;
  onSelectDuration: (duration: DurationMinutes) => void;
  onBookService: (service: ServiceItem, duration: DurationMinutes) => void;
}

const DURATIONS: DurationMinutes[] = [60, 90, 120];

export function ServicesSection({
  lang,
  selectedDuration,
  onSelectDuration,
  onBookService,
}: ServicesSectionProps) {
  const copy = UI_COPY[lang];

  return (
    <section id="services" className="py-16 md:py-24 scroll-mt-16">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#DCE0DD] dark:border-[#242C28]">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#1F4E43] dark:text-[#69BDAA]">{copy.services.eyebrow}</p>
            <h2
              className="mt-2 font-display font-semibold tracking-[-0.02em] leading-[1.12] text-[#121413] dark:text-[#F4F6F4] text-balance"
              style={{ fontSize: 'clamp(2rem, 3.2vw, 3rem)' }}
            >
              {copy.services.title}
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#525A56] dark:text-[#A5B0AA]">
              {copy.services.subtitle}
            </p>
          </div>

          {/* Interactive Duration Segmented Control */}
          <div className="flex flex-col items-start md:items-end gap-2 shrink-0">
            <span className="text-[12px] font-medium text-[#5A625E] dark:text-[#9CA7A1]">
              {copy.services.durationLabel}
            </span>
            <div
              className="inline-flex items-center p-1 bg-[#E9ECEA] dark:bg-[#19201D] border border-[#DCE0DD] dark:border-[#28312C] rounded-lg"
              role="group"
              aria-label={copy.services.durationLabel}
            >
              {DURATIONS.map((duration) => {
                const active = selectedDuration === duration;
                return (
                  <button
                    key={duration}
                    type="button"
                    onClick={() => onSelectDuration(duration)}
                    aria-pressed={active}
                    className={`px-4 py-2 text-[13px] font-semibold rounded-md transition-colors tabular-nums whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4E43] ${
                      active
                        ? 'bg-[#FFFFFF] dark:bg-[#2F7866] text-[#121413] dark:text-white shadow-xs'
                        : 'text-[#525A56] dark:text-[#A3AEA8] hover:text-[#121413] dark:hover:text-white'
                    }`}
                  >
                    {duration} {copy.services.minutesSuffix}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Asymmetric Editorial Bento Layout for 5 Services */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 md:gap-8">
          {SERVICES.map((service, index) => {
            const colSpanClass =
              index < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
            const isTopRow = index < 2;

            return (
              <article
                key={service.id}
                className={`${colSpanClass} flex flex-col bg-[#FFFFFF] dark:bg-[#151A18] border border-[#DCE0DD] dark:border-[#242C28] rounded-xl overflow-hidden transition-transform duration-200 hover:-translate-y-0.5`}
              >
                <div className={isTopRow ? 'aspect-[16/10] w-full' : 'aspect-[4/3] w-full'}>
                  <SafeImage
                    src={service.image}
                    alt={service.imageAlt[lang]}
                    containerClassName="w-full h-full"
                    className="w-full h-full object-cover"
                    fallbackLabel={service.name[lang]}
                  />
                </div>

                <div className="p-6 flex flex-col flex-1 justify-between gap-6">
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-[12px] font-semibold tracking-[0.04em] text-[#9C7A3C] dark:text-[#C9A86A] tabular-nums">
                        {service.number}.
                      </span>
                      <span className="text-[12px] text-[#59615D] dark:text-[#9CA7A1] tabular-nums">
                        {selectedDuration} {copy.services.minutesSuffix}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-[26px] font-semibold leading-tight tracking-tight text-[#121413] dark:text-[#F4F6F4]">
                      {service.name[lang]}
                    </h3>

                    <p className="mt-2.5 text-[14px] leading-[1.65] text-[#4F5753] dark:text-[#A9B3AD]">
                      {isTopRow ? service.description[lang] : service.summary[lang]}
                    </p>

                    <ul className="mt-4 space-y-2" aria-label={copy.services.whatsIncluded}>
                      {service.highlights[lang].map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2.5 text-[13px] leading-[1.5] text-[#3F4642] dark:text-[#C2CBC6]"
                        >
                          <Check className="w-4 h-4 text-[#1F4E43] dark:text-[#5FB8A1] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    {service.note && (
                      <p className="mt-4 text-[12px] italic text-[#5B635F] dark:text-[#9CA7A1]">
                        {service.note[lang]}
                      </p>
                    )}
                  </div>

                  <div className="pt-5 border-t border-[#E6EAE7] dark:border-[#232B27] flex flex-wrap items-center justify-between gap-3">
                    <p className="text-[12px] font-medium text-[#525A56] dark:text-[#9CA7A1]">
                      {copy.services.transportNote}
                    </p>

                    <button
                      type="button"
                      onClick={() => onBookService(service, selectedDuration)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 text-[13px] font-semibold text-[#1F4E43] dark:text-[#74C8B2] border border-[#1F4E43]/30 dark:border-[#4CA68E]/40 hover:bg-[#1F4E43] hover:text-white dark:hover:bg-[#2F7866] dark:hover:text-white rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4E43]"
                    >
                      <span>{copy.services.bookService}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
