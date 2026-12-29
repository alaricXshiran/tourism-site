import { getCollection } from 'astro:content';
import type { Lang } from '../i18n/languages';

/** All place guides in display order, with their words in one language. Missing translations fall back to English. */
export async function getPlaces(lang: Lang) {
  const words = Object.fromEntries((await getCollection('placeText')).map((x) => [x.id, x.data]));
  return (await getCollection('places'))
    .sort((a, b) => a.data.order - b.data.order)
    .map(({ id, data }) => ({ id, data, text: words[lang]?.[id] ?? words.en[id] }));
}

export type Place = Awaited<ReturnType<typeof getPlaces>>[number];
