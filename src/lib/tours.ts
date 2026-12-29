import { getCollection } from 'astro:content';
import type { Lang } from '../i18n/languages';

/** All tours in display order, with their words in one language. Missing translations fall back to English. */
export async function getTours(lang: Lang) {
  const words = Object.fromEntries((await getCollection('tourText')).map((x) => [x.id, x.data]));
  return (await getCollection('tours'))
    .sort((a, b) => a.data.order - b.data.order)
    .map(({ id, data }) => ({ id, data, text: words[lang]?.[id] ?? words.en[id] }));
}

export type Tour = Awaited<ReturnType<typeof getTours>>[number];
