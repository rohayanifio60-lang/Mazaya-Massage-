import { useState, useEffect } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { Language, Theme } from '../types/mazaya';
import { UI_COPY } from '../data/content';
import { MazayaLogo } from './MazayaLogo';

interface HeaderProps {
  lang: Language;
  theme: Theme;
  onToggleLang: (next: Language) => void;
  onToggleTheme: () => void;
  onBookClick: () => void;
}

export function Header({ lang, theme, onToggleLang, onToggleTheme, onBookClick }: HeaderProps) {
  const copy = UI_COPY[lang];
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#services', label: copy.nav.services },
    { href: '#areas', label: copy.nav.areas },
    { href: '#articles', label: copy.nav.articles },
    { href: '#faq', label: copy.nav.faq },
    { href: '#contact', label: copy.nav.contact },
  ];

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[#F5F6F5]/95 dark:bg-[#0E1110]/95 backdrop-blur-md border-[#DCE0DD] dark:border-[#242C28]'
          : 'bg-[#F5F6F5]/80 dark:bg-[#0E1110]/80 backdrop-blur-sm border-transparent'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 h-16 md:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Clean brand mark with creative MZY monogram */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 font-display text-2xl md:text-[26px] font-semibold tracking-tight text-[#121413] dark:text-[#F1F3F1] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4E43] dark:focus-visible:ring-[#4CA68E] rounded-sm"
        >
          <MazayaLogo size={32} />
          <span>Mazaya Massage</span>
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label={lang === 'id' ? 'Navigasi Utama' : 'Primary Navigation'} className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[14px] font-medium text-[#4D5450] dark:text-[#B1BAB5] hover:text-[#1F4E43] dark:hover:text-[#6EC2AC] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4E43] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action on desktop, menu button on mobile */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-semibold text-white bg-[#1F4E43] hover:bg-[#173C33] dark:bg-[#2F7866] dark:hover:bg-[#3A8C78] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1F4E43] dark:focus-visible:ring-offset-[#0E1110]"
          >
            {copy.nav.bookCta}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? (lang === 'id' ? 'Tutup menu' : 'Close menu') : lang === 'id' ? 'Buka menu' : 'Open menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#DCE0DD] dark:border-[#2A332E] text-[#121413] dark:text-[#F1F3F1] hover:bg-[#E9ECEA] dark:hover:bg-[#1A201D] transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-t border-[#DCE0DD] dark:border-[#242C28] bg-[#FFFFFF] dark:bg-[#141917] px-5 py-5 animate-fade-in"
        >
          <nav className="flex flex-col gap-1" aria-label={lang === 'id' ? 'Navigasi Mobile' : 'Mobile Navigation'}>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="py-3 text-[15px] font-medium text-[#1C211F] dark:text-[#E7ECE9] border-b border-[#ECEFED] dark:border-[#222926] last:border-b-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-5 pt-4 border-t border-[#DCE0DD] dark:border-[#242C28] flex items-center justify-between gap-3">
            <div className="inline-flex items-center p-1 bg-[#EFF2F0] dark:bg-[#1E2522] rounded-md" role="group" aria-label={lang === 'id' ? 'Pilih Bahasa' : 'Select Language'}>
              <button
                type="button"
                onClick={() => onToggleLang('id')}
                className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer ${
                  lang === 'id'
                    ? 'bg-white dark:bg-[#2F7866] text-[#121413] dark:text-white shadow-sm'
                    : 'text-[#545B57] dark:text-[#A4AEA8]'
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => onToggleLang('en')}
                className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'bg-white dark:bg-[#2F7866] text-[#121413] dark:text-white shadow-sm'
                    : 'text-[#545B57] dark:text-[#A4AEA8]'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-md border border-[#DCE0DD] dark:border-[#2D3631] text-[#121413] dark:text-[#F1F3F1] cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              <span>{theme === 'dark' ? copy.theme.light : copy.theme.dark}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onBookClick();
            }}
            className="mt-4 w-full py-3 text-sm font-semibold text-white bg-[#1F4E43] hover:bg-[#173C33] dark:bg-[#2F7866] rounded-md cursor-pointer"
          >
            {copy.nav.bookCta}
          </button>
        </div>
      )}
    </header>
  );
}
