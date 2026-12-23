import { ArrowRight, Check, MapPin, MessageCircle } from 'lucide-react';
import { AreaItem, Language } from '../types/mazaya';
import { AREAS, UI_COPY } from '../data/content';
import { buildWhatsAppUrl } from '../utils/booking';

interface AreasSectionProps {
  lang: Language;
  onSelectArea: (area: AreaItem) => void;
}

export function AreasSection({ lang, onSelectArea }: AreasSectionProps) {
  const copy = UI_COPY[lang];
  const photoCatalogMsg =
    lang === 'id'
      ? 'Halo Mazaya Massage, saya ingin melihat katalog foto terapis yang tersedia saat ini.'
      : 'Hello Mazaya Massage, I would like to request the currently available therapist photo catalog.';

  return (
    <section
      id="areas"
      className="py-16 md:py-24 bg-[#ECEFEE] dark:bg-[#121614] border-y border-[#DCE0DD] dark:border-[#222A26] scroll-mt-16"
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="max-w-2xl pb-10">
          <p className="text-[13px] font-medium text-[#1F4E43] dark:text-[#69BDAA]">{copy.areas.eyebrow}</p>
          <h2
            className="mt-2 font-display font-semibold tracking-[-0.02em] leading-[1.12] text-[#121413] dark:text-[#F4F6F4] text-balance"
            style={{ fontSize: 'clamp(2rem, 3.2vw, 3rem)' }}
          >
            {copy.areas.title}
          </h2>
          <p className="mt-3 text-[15px] leading-[1.65] text-[#525A56] dark:text-[#A5B0AA]">{copy.areas.subtitle}</p>
        </div>

        {/* 4 Coverage Zones Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {AREAS.map((area) => (
            <article
              key={area.id}
              className="flex flex-col justify-between bg-[#FFFFFF] dark:bg-[#171D1A] border border-[#DCE0DD] dark:border-[#27302B] rounded-xl p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <MapPin className="w-4 h-4 text-[#1F4E43] dark:text-[#63BBA4] shrink-0" aria-hidden="true" />
                  <span className="text-[12px] text-[#59615D] dark:text-[#9CA7A1] tabular-nums">
                    {copy.areas.etaPrefix} {area.eta[lang]}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-[26px] font-semibold tracking-tight text-[#121413] dark:text-[#F4F6F4]">
                  {area.name[lang]}
                </h3>

                <p className="mt-2 text-[13px] leading-[1.6] text-[#525A56] dark:text-[#A5B0AA]">
                  {area.description[lang]}
                </p>

                <p className="mt-4 text-[12px] leading-[1.7] text-[#3F4642] dark:text-[#C5CEC9]">
                  {area.districts.join(' · ')}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E6EAE7] dark:border-[#252E29] space-y-3">
                <div className="flex items-center gap-2 text-[12px] font-semibold text-[#1F4E43] dark:text-[#6CC2AC]">
                  <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{copy.areas.freeTransport}</span>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectArea(area)}
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#121413] dark:text-[#F1F3F1] hover:text-[#1F4E43] dark:hover:text-[#6CC2AC] transition-colors cursor-pointer"
                >
                  <span>{copy.areas.selectArea}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Booking Steps + Therapist Photo Selection Promise */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-[#FFFFFF] dark:bg-[#171D1A] border border-[#DCE0DD] dark:border-[#27302B] rounded-xl p-6 md:p-8">
            <h3 className="font-display text-[26px] font-semibold tracking-tight text-[#121413] dark:text-[#F4F6F4]">
              {copy.areas.stepsTitle}
            </h3>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {copy.areas.steps.map((step) => (
                <div key={step.num} className="space-y-2">
                  <p className="text-[12px] font-semibold text-[#9C7A3C] dark:text-[#C9A86A] tabular-nums">{step.num}.</p>
                  <p className="text-[15px] font-semibold text-[#121413] dark:text-[#F1F3F1]">{step.title}</p>
                  <p className="text-[13px] leading-[1.6] text-[#525A56] dark:text-[#A5B0AA]">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#1F4E43] dark:bg-[#1E3B34] border border-[#1F4E43] dark:border-[#2E544A] rounded-xl p-6 md:p-8 text-white flex flex-col justify-between gap-6">
            <div>
              <h3 className="font-display text-[28px] font-semibold leading-tight tracking-tight">
                {copy.areas.photoNoteTitle}
              </h3>
              <p className="mt-3 text-[14px] leading-[1.65] text-white/85">{copy.areas.photoNoteDesc}</p>
            </div>

            <a
              href={buildWhatsAppUrl(photoCatalogMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-[13px] font-semibold bg-white text-[#153930] hover:bg-[#F0F4F2] rounded-md transition-colors whitespace-nowrap shrink-0 self-start"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>{copy.areas.photoNoteCta}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
