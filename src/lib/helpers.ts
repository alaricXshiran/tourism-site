import { brand, hosting } from '../config/site';
import { langs, type Lang } from '../i18n/languages';

const base = hosting.base.replace(/\/$/, '');

/** Builds an internal link that works on GitHub Pages and on a client's own domain. */
export const link = (lang: Lang, path = '') => `${base}${lang === 'en' ? '' : `/${lang}`}/${path}`;

/** Points to a file in the public folder. */
export const asset = (file: string) => `${base}/${file}`;

/** WhatsApp link with the message already written. */
export const whatsapp = (message: string) =>
  `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(message)}`;

/** Every page exists in every language. English has no language code in its address. */
export const languagePaths = () =>
  langs.map((lang) => ({ params: { lang: lang === 'en' ? undefined : lang }, props: { lang } }));

/** Turns [longitude, latitude] into a position on the island map. */
export const project = ([lon, lat]: [number, number]) => [
  Math.round((lon - 79.5) * 198.15 * 10) / 10,
  Math.round((9.9 - lat) * 200 * 10) / 10,
];
