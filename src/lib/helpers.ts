import { brand, hosting } from '../config/site';
import type { Lang } from '../i18n/ui';

const base = hosting.base.replace(/\/$/, '');

/** Builds an internal link that works on GitHub Pages and on a client's own domain. */
export const link = (lang: Lang, path = '') => `${base}${lang === 'en' ? '' : `/${lang}`}/${path}`;

/** Points to a file in the public folder. */
export const asset = (file: string) => `${base}/${file}`;

/** WhatsApp link with the message already written. */
export const whatsapp = (message: string) =>
  `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(message)}`;

/** Every page exists in both languages. */
export const languagePaths = () => [
  { params: { lang: undefined }, props: { lang: 'en' as const } },
  { params: { lang: 'de' }, props: { lang: 'de' as const } },
];

/** Turns [longitude, latitude] into a position on the island map. */
export const project = ([lon, lat]: [number, number]) => [
  Math.round((lon - 79.5) * 198.15 * 10) / 10,
  Math.round((9.9 - lat) * 200 * 10) / 10,
];
