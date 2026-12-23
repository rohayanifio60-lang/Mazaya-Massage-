import { Moon, Sun } from 'lucide-react';
import { Language, Theme } from '../types/mazaya';
import { AREAS, UI_COPY } from '../data/content';
import { buildWhatsAppUrl, WHATSAPP_NUMBER_LOCAL } from '../utils/booking';
import { MazayaLogo } from './MazayaLogo';

interface FooterProps {
  lang: Language;
  theme: Theme;
  onToggleLang: (next: Language) => void;
  onToggleTheme: () => void;
}

export function Footer({ lang, theme, onToggleLang, onToggleTheme }: FooterProps) {
  const copy = UI_COPY[lang];

  return (
    <footer className="bg-[#ECEFEE] dark:bg-[#0B0E0D] border-t border-[#DCE0DD] dark:border-[#202724] pt-14 pb-24 sm:pb-12">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#D7DDD9] dark:border-[#202724]">
          <div className="lg:col-span-4 space-y-4">
            <a href="#top" className="inline-flex items-center gap-3 font-display text-[28px] font-semibold tracking-tight text-[#121413] dark:text-[#F4F6F4]">
              <MazayaLogo size={38} />
              <span>Mazaya Massage</span>
            </a>
            <p className="text-[14px] leading-[1.65] text-[#525A56] dark:text-[#9BA6A0] max-w-[34ch]">
              {copy.footer.tagline}
            </p>
            <div className="flex items-center gap-2.5 pt-2">
              <div className="inline-flex items-center p-1 bg-[#FFFFFF] dark:bg-[#171D1A] border border-[#D4DAD6] dark:border-[#28312C] rounded-md">
                <button
                  type="button"
                  onClick={() => onToggleLang('id')}
                  className={`px-2.5 py-1 text-[11px] font-semibold rounded-sm cursor-pointer ${
                    lang === 'id' ? 'bg-[#1F4E43] text-white dark:bg-[#2F7866]' : 'text-[#525A56] dark:text-[#9BA6A0]'
                  }`}
                >
                  ID
                </button>
                <button
                  type="button"
                  onClick={() => onToggleLang('en')}
                  className={`px-2.5 py-1 text-[11px] font-semibold rounded-sm cursor-pointer ${
                    lang === 'en' ? 'bg-[#1F4E43] text-white dark:bg-[#2F7866]' : 'text-[#525A56] dark:text-[#9BA6A0]'
                  }`}
                >
                  EN
                </button>
              </div>
              <button
                type="button"
                onClick={onToggleTheme}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-semibold rounded-md bg-[#FFFFFF] dark:bg-[#171D1A] border border-[#D4DAD6] dark:border-[#28312C] text-[#1C211F] dark:text-[#E7ECE9] cursor-pointer"
              >
                {theme === 'dark' ? <Sun className="w-3.5 h-3.5 text-[#C9A86A]" /> : <Moon className="w-3.5 h-3.5 text-[#1F4E43]" />}
                <span>{theme === 'dark' ? copy.theme.light : copy.theme.dark}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[13px] font-semibold text-[#121413] dark:text-[#F1F3F1]">{copy.footer.linksTitle}</h3>
            <ul className="mt-4 space-y-2.5 text-[13px] text-[#525A56] dark:text-[#9BA6A0]">
              <li><a href="#services" className="hover:text-[#1F4E43] dark:hover:text-[#6CC2AC]">{copy.nav.services}</a></li>
              <li><a href="#areas" className="hover:text-[#1F4E43] dark:hover:text-[#6CC2AC]">{copy.nav.areas}</a></li>
              <li><a href="#articles" className="hover:text-[#1F4E43] dark:hover:text-[#6CC2AC]">{copy.nav.articles}</a></li>
              <li><a href="#faq" className="hover:text-[#1F4E43] dark:hover:text-[#6CC2AC]">{copy.nav.faq}</a></li>
              <li><a href="#contact" className="hover:text-[#1F4E43] dark:hover:text-[#6CC2AC]">{copy.nav.contact}</a></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[13px] font-semibold text-[#121413] dark:text-[#F1F3F1]">{copy.footer.areasTitle}</h3>
            <ul className="mt-4 space-y-2.5 text-[13px] text-[#525A56] dark:text-[#9BA6A0]">
              {AREAS.map((area) => (
                <li key={area.id}>{area.name[lang]}</li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[13px] font-semibold text-[#121413] dark:text-[#F1F3F1]">{copy.footer.contactTitle}</h3>
            <div className="mt-4 space-y-2 text-[13px] text-[#525A56] dark:text-[#9BA6A0]">
              <p>
                WhatsApp:{' '}
                <a
                  href={buildWhatsAppUrl(
                    lang === 'id'
                      ? 'Halo Mazaya Massage, saya ingin informasi layanan pijat panggilan.'
                      : 'Hello Mazaya Massage, I would like information about your services.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#121413] dark:text-[#F1F3F1] tabular-nums hover:text-[#1F4E43] dark:hover:text-[#6CC2AC]"
                >
                  {WHATSAPP_NUMBER_LOCAL}
                </a>
              </p>
              <p>{copy.contact.infoHoursValue}</p>
              <p>{lang === 'id' ? 'Gratis transportasi · Bebas pilih foto' : 'Free transport · Therapist photo selection'}</p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12px] text-[#5B635F] dark:text-[#8E9993]">
          <p>{copy.footer.rights}</p>
          <p>Jakarta, Indonesia</p>
        </div>
      </div>
    </footer>
  );
}
