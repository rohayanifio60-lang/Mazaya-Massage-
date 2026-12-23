import { useEffect, useState } from 'react';
import { AreaItem, BookingInput, DurationMinutes, Language, ServiceItem, Theme } from './types/mazaya';
import { AREAS, SERVICES } from './data/content';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { AreasSection } from './components/AreasSection';
import { ArticlesSection } from './components/ArticlesSection';
import { FaqSection } from './components/FaqSection';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { FloatingControls } from './components/FloatingControls';

function getInitialLang(): Language {
  try {
    const saved = localStorage.getItem('mazaya-lang');
    if (saved === 'id' || saved === 'en') return saved;
  } catch {
    // ignore storage access issues
  }
  return 'id';
}

function getInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem('mazaya-theme');
    if (saved === 'dark' || saved === 'light') return saved;
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
  } catch {
    // ignore storage access issues
  }
  return 'light';
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLang);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [selectedDuration, setSelectedDuration] = useState<DurationMinutes>(90);
  const [booking, setBooking] = useState<BookingInput>({
    customerName: '',
    serviceId: SERVICES[0].id,
    duration: 90,
    areaId: AREAS[1].id,
    address: '',
    scheduleType: 'now',
    preferredTime: '',
    requestPhoto: true,
    notes: '',
  });

  // Sync theme class on <html> and persist preference
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('mazaya-theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  // Sync language attribute, SEO document title/description, and persist preference
  useEffect(() => {
    document.documentElement.lang = lang;
    if (lang === 'en') {
      document.title = 'Mazaya Massage – 24-Hour On-Call Massage in Jakarta';
    } else {
      document.title = 'Mazaya Massage – Pijat Panggilan 24 Jam Jakarta';
    }
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute(
        'content',
        lang === 'en'
          ? '24-hour private on-call massage across Central, South, North, and East Jakarta. Choose therapist photos freely with complimentary transportation. WhatsApp 081401610376.'
          : 'Pijat panggilan 24 jam profesional di Jakarta Pusat, Selatan, Utara, dan Timur. Bebas pilih foto terapis, gratis transportasi. Pesan via WhatsApp 081401610376.'
      );
    }
    try {
      localStorage.setItem('mazaya-lang', lang);
    } catch {
      // ignore
    }
  }, [lang]);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleBookService = (service: ServiceItem, duration: DurationMinutes) => {
    setBooking((prev) => ({
      ...prev,
      serviceId: service.id,
      duration,
    }));
    scrollToContact();
  };

  const handleSelectArea = (area: AreaItem) => {
    setBooking((prev) => ({
      ...prev,
      areaId: area.id,
    }));
    scrollToContact();
  };

  const handleBookRelatedService = (serviceId: string) => {
    setBooking((prev) => ({
      ...prev,
      serviceId,
    }));
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-[#F5F6F5] text-[#121413] dark:bg-[#0E1110] dark:text-[#F1F3F1] transition-colors duration-200">
      <Header
        lang={lang}
        theme={theme}
        onToggleLang={setLang}
        onToggleTheme={handleToggleTheme}
        onBookClick={scrollToContact}
      />

      <main>
        <Hero
          lang={lang}
          theme={theme}
          onToggleLang={setLang}
          onToggleTheme={handleToggleTheme}
        />

        <ServicesSection
          lang={lang}
          selectedDuration={selectedDuration}
          onSelectDuration={(dur) => {
            setSelectedDuration(dur);
            setBooking((prev) => ({ ...prev, duration: dur }));
          }}
          onBookService={handleBookService}
        />

        <AreasSection lang={lang} onSelectArea={handleSelectArea} />

        <ArticlesSection lang={lang} onBookRelatedService={handleBookRelatedService} />

        <FaqSection lang={lang} />

        <BookingSection lang={lang} booking={booking} onChangeBooking={setBooking} />
      </main>

      <Footer
        lang={lang}
        theme={theme}
        onToggleLang={setLang}
        onToggleTheme={handleToggleTheme}
      />

      <FloatingControls lang={lang} />
    </div>
  );
}
