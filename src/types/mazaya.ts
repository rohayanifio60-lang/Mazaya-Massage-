export type Language = 'id' | 'en';
export type Theme = 'light' | 'dark';
export type DurationMinutes = 60 | 90 | 120;

export interface LocalizedText {
  id: string;
  en: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  name: LocalizedText;
  summary: LocalizedText;
  description: LocalizedText;
  highlights: {
    id: string[];
    en: string[];
  };
  image?: string;
  imageAlt: LocalizedText;
  featured?: boolean;
  note?: LocalizedText;
}

export interface AreaItem {
  id: string;
  name: LocalizedText;
  eta: LocalizedText;
  districts: string[];
  description: LocalizedText;
}

export type ArticleCategory = 'all' | 'wellness' | 'technique' | 'relaxation' | 'lifestyle';

export interface ArticleItem {
  id: string;
  slug: string;
  number: string;
  category: Exclude<ArticleCategory, 'all'>;
  categoryLabel: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  date: LocalizedText;
  readTime: LocalizedText;
  author: string;
  image?: string;
  imageAlt: LocalizedText;
  relatedServiceId: string;
  content: {
    id: string[];
    en: string[];
  };
  takeaways: {
    id: string[];
    en: string[];
  };
}

export type FaqCategory = 'all' | 'booking' | 'services' | 'coverage' | 'privacy';

export interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, 'all'>;
  categoryLabel: LocalizedText;
  question: LocalizedText;
  answer: LocalizedText;
}

export interface BookingInput {
  customerName: string;
  serviceId: string;
  duration: DurationMinutes;
  areaId: string;
  address: string;
  scheduleType: 'now' | 'scheduled';
  preferredTime: string;
  requestPhoto: boolean;
  notes: string;
}

export interface BookingValidationResult {
  valid: boolean;
  errors: Partial<Record<'customerName' | 'serviceId' | 'areaId' | 'address' | 'preferredTime', string>>;
}
