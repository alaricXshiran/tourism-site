/** Every language of the site. English is the default, the rest follow alphabetically by English name. */
export const languages = {
  en: { english: 'English', name: 'English', locale: 'en_GB' },
  zh: { english: 'Chinese', name: '中文', locale: 'zh_CN' },
  nl: { english: 'Dutch', name: 'Nederlands', locale: 'nl_NL' },
  fr: { english: 'French', name: 'Français', locale: 'fr_FR' },
  de: { english: 'German', name: 'Deutsch', locale: 'de_DE' },
  hi: { english: 'Hindi', name: 'हिन्दी', locale: 'hi_IN' },
  it: { english: 'Italian', name: 'Italiano', locale: 'it_IT' },
  ja: { english: 'Japanese', name: '日本語', locale: 'ja_JP' },
  pl: { english: 'Polish', name: 'Polski', locale: 'pl_PL' },
  ru: { english: 'Russian', name: 'Русский', locale: 'ru_RU' },
  es: { english: 'Spanish', name: 'Español', locale: 'es_ES' },
} as const;

export type Lang = keyof typeof languages;
export const langs = Object.keys(languages) as Lang[];
