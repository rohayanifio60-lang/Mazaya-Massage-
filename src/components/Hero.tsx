import { ArrowDownRight, MessageCircle, Moon, Sun } from 'lucide-react';
import { Language, Theme } from '../types/mazaya';
import { IMAGES, UI_COPY } from '../data/content';
import { buildWhatsAppUrl } from '../utils/booking';
import { SafeImage } from './SafeImage';

interface HeroProps {
  lang: Language;
  theme: Theme;
  onToggleLang: (next: Language) => void;
  onToggleTheme: () => void;
}

export function Hero({ lang, theme, onToggleLang, onToggleTheme }: HeroProps) {
  const copy = UI_COPY[lang];
  const whatsappGreeting =
    lang === 'id'
      ? 'Halo Mazaya Massage, saya ingin informasi layanan pijat panggilan 24 jam dan katalog foto terapis yang tersedia.'
      : 'Hello Mazaya Massage, I would like information on your 24-hour on-call massage and available therapist photos.';
  const whatsappHref = buildWhatsAppUrl(whatsappGreeting);

  return (
    <section id="top" className="relative pt-5 pb-10 md:pt-7 md:pb-16">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        {/* Compact Preferences Toolbar inside Hero (keeps header strictly 3-zone) */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 md:pb-6 border-b border-[#DCE0DD] dark:border-[#242C28]">
          <p className="text-[13px] font-medium tracking-[0.02em] text-[#525A56] dark:text-[#A5B0AA]">
            {copy.hero.eyebrow}
          </p>

          <div className="flex items-center gap-3">
            <div
              className="inline-flex items-center p-1 bg-[#EAECEB] dark:bg-[#19201D] border border-[#DCE0DD] dark:border-[#28312C] rounded-md"
              role="group"
              aria-label={lang === 'id' ? 'Pilih Bahasa' : 'Language Switcher'}
            >
              <button
                type="button"
                onClick={() => onToggleLang('id')}
                aria-pressed={lang === 'id'}
                className={`px-3 py-1.5 text-[12px] font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4E43] ${
                  lang === 'id'
                    ? 'bg-[#FFFFFF] dark:bg-[#2F7866] text-[#121413] dark:text-white shadow-xs'
                    : 'text-[#525A56] dark:text-[#9CA7A1] hover:text-[#121413] dark:hover:text-white'
                }`}
              >
                Indonesia
              </button>
              <button
                type="button"
                onClick={() => onToggleLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-3 py-1.5 text-[12px] font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4E43] ${
                  lang === 'en'
                    ? 'bg-[#FFFFFF] dark:bg-[#2F7866] text-[#121413] dark:text-white shadow-xs'
                    : 'text-[#525A56] dark:text-[#9CA7A1] hover:text-[#121413] dark:hover:text-white'
                }`}
              >
                English
              </button>
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'dark'
                  ? lang === 'id'
                    ? 'Aktifkan mode terang'
                    : 'Switch to light mode'
                  : lang === 'id'
                    ? 'Aktifkan mode gelap'
                    : 'Switch to dark mode'
              }
              className="inline-flex items-center gap-2 px-3.5 py-2 text-[12px] font-semibold rounded-md bg-[#FFFFFF] dark:bg-[#19201D] border border-[#DCE0DD] dark:border-[#28312C] text-[#1C211F] dark:text-[#E9ECEA] hover:border-[#1F4E43] dark:hover:border-[#4CA68E] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4E43]"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#C9A86A]" aria-hidden="true" />
                  <span>{copy.theme.light}</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#1F4E43]" aria-hidden="true" />
                  <span>{copy.theme.dark}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Asymmetric 2-Column Balanced Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-6 md:pt-9 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-8 animate-fade-up">
            <div>
              <h1
                className="font-display font-semibold tracking-[-0.02em] leading-[1.08] text-[#121413] dark:text-[#F4F6F4] text-balance"
                style={{ fontSize: 'clamp(2.5rem, 4.4vw, 4rem)' }}
              >
                {copy.hero.title}
              </h1>

              <p className="mt-6 text-[16px] leading-[1.7] text-[#4C534F] dark:text-[#A9B3AD] max-w-[46ch]">
                {copy.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-[14px] font-semibold text-white bg-[#1F4E43] hover:bg-[#163A31] dark:bg-[#2F7866] dark:hover:bg-[#3A8C78] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1F4E43] dark:focus-visible:ring-offset-[#0E1110]"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{copy.hero.primaryCta}</span>
                </a>

                <a
                  href="#services"
                  className="inline-flex items-center gap-1.5 px-2 py-3 text-[14px] font-semibold text-[#1F4E43] dark:text-[#6BC0AA] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  <span>{copy.hero.secondaryCta}</span>
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="pt-6 border-t border-[#DCE0DD] dark:border-[#242C28] flex items-baseline justify-between gap-4">
              <div>
                <p className="text-[12px] text-[#5E6662] dark:text-[#96A19B]">WhatsApp 24/7</p>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[20px] font-semibold tabular-nums text-[#121413] dark:text-[#F1F3F1] hover:text-[#1F4E43] dark:hover:text-[#6BC0AA] transition-colors"
                >
                  081401610376
                </a>
              </div>
              <p className="text-[13px] text-[#5E6662] dark:text-[#96A19B] text-right">
                {lang === 'id' ? 'Rumah · Apartemen · Hotel' : 'Home · Apartment · Hotel'}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 animate-fade-up delay-100">
            <div className="relative h-[300px] sm:h-[400px] lg:h-full lg:min-h-[410px] rounded-xl overflow-hidden border border-[#DCE0DD] dark:border-[#242C28]">
              <SafeImage
                src={IMAGES.hero}
                alt={
                  lang === 'id'
                    ? 'Suite kamar hotel tenang di Jakarta siap untuk layanan pijat panggilan Mazaya Massage'
                    : 'Quiet Jakarta hotel suite prepared for a Mazaya Massage private in-room session'
                }
                loading="eager"
                containerClassName="w-full h-full"
                className="w-full h-full object-cover"
                fallbackLabel="Mazaya Massage"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 text-white">
                <div>
                  <p className="font-display text-2xl sm:text-[28px] font-semibold leading-tight tracking-tight">
                    {copy.hero.imageCaptionTitle}
                  </p>
                  <p className="text-[13px] text-white/85 mt-0.5">{copy.hero.imageCaptionSub}</p>
                </div>
                <p className="text-[13px] font-medium text-white/90 tabular-nums">
                  {lang === 'id'
                    ? 'Jakarta Pusat · Selatan · Utara · Timur'
                    : 'Central · South · North · East Jakarta'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip */}
        <div className="mt-8 md:mt-9 grid grid-cols-2 lg:grid-cols-4 border-y border-[#DCE0DD] dark:border-[#242C28]">
          {copy.hero.metrics.map((metric, idx) => (
            <div
              key={metric.label}
              className={`py-5 px-4 sm:px-6 border-[#DCE0DD] dark:border-[#242C28] ${
                idx >= 2 ? 'border-t lg:border-t-0' : ''
              } ${idx % 2 === 1 ? 'border-l' : ''} ${idx === 2 ? 'lg:border-l' : ''}`}
            >
              <p className="font-display text-[28px] sm:text-[32px] font-semibold leading-none text-[#121413] dark:text-[#F1F3F1] tabular-nums">
                {metric.value}
              </p>
              <p className="mt-2 text-[13px] text-[#565E5A] dark:text-[#9FA9A3]">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
