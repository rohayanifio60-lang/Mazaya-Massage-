import { ArticleCategory, ArticleItem, FaqCategory, FaqItem, Language } from '../types/mazaya';

export function filterArticles(articles: ArticleItem[], category: ArticleCategory): ArticleItem[] {
  if (category === 'all') {
    return articles;
  }
  return articles.filter((article) => article.category === category);
}

export function filterFaqs(faqs: FaqItem[], query: string, category: FaqCategory, lang: Language): FaqItem[] {
  const normalizedQuery = query.trim().toLowerCase();

  return faqs.filter((item) => {
    const matchesCategory = category === 'all' || item.category === category;
    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const questionText = item.question[lang].toLowerCase();
    const answerText = item.answer[lang].toLowerCase();
    const categoryText = item.categoryLabel[lang].toLowerCase();

    return questionText.includes(normalizedQuery) || answerText.includes(normalizedQuery) || categoryText.includes(normalizedQuery);
  });
}

export function countFaqsByCategory(faqs: FaqItem[]): Record<FaqCategory, number> {
  const counts: Record<FaqCategory, number> = {
    all: faqs.length,
    booking: 0,
    services: 0,
    coverage: 0,
    privacy: 0,
  };

  for (const faq of faqs) {
    counts[faq.category] += 1;
  }

  return counts;
}
