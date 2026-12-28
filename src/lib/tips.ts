import { getCollection, type CollectionEntry } from 'astro:content';

// Energy Tips, newest first.
export async function getSortedTips() {
  const tips = await getCollection('tips');
  return tips.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function formatDate(date: Date) {
  return date.toLocaleDateString('en-SG', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

// Search-result description: the subtitle, or the article's opening text when it has none.
export function tipDescription(tip: CollectionEntry<'tips'>) {
  if (tip.data.subtitle) return tip.data.subtitle;
  const opening = (tip.body ?? '')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .find((p) => p && !/^(#|!\[|[-*] |\{%)/.test(p));
  if (!opening) return undefined;
  const text = opening
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*_`]/g, '')
    .replace(/\s+/g, ' ');
  return text.length <= 155 ? text : `${text.slice(0, 154).replace(/\s+\S*$/, '')}…`;
}
