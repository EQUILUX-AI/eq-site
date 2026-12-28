import { getCollection } from 'astro:content';
import { helpCategories } from './help-categories';

// Help articles grouped by section, both in page order. Empty sections are left out.
export async function getHelpSections() {
  const articles = await getCollection('help');
  return helpCategories
    .map((category) => ({
      ...category,
      articles: articles
        .filter((a) => a.data.category === category.value)
        .sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title)),
    }))
    .filter((section) => section.articles.length > 0);
}
