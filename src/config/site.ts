/**
 * EVERYTHING YOU CHANGE FOR A NEW CLIENT IS IN THIS FILE.
 * Brand, WhatsApp number, colours, currency order and web address.
 */

export const brand = {
  name: 'Serendib Trails',
  // Digits only, with country code, e.g. '94771234567'.
  // Leave it empty for a demo: WhatsApp then opens and lets you choose who to send the message to.
  whatsapp: '',
  whatsappDisplay: '+94 7X XXX XXXX',
  email: 'hello@example.com',
  city: 'Kandy',
  // Tourist board (SLTDA) registration number. It appears on the About page once filled in.
  licence: '',
  // Shows "sample" labels on reviews and a demo note in the footer. Set to false for a real client.
  demo: true,
};

/** Four colours restyle the whole site. Dark mode is mixed from them automatically. */
export const colours = {
  primary: '#0b4f3a', // tea-leaf green: large areas and buttons
  accent: '#0a6c9c', // ocean blue: links and map routes
  sand: '#f1e6cf', // warm sand: panels
  sun: '#f5b63d', // small highlights
};

/** Currencies shown first in the menu. The first one is the default. All others follow by code. */
export const firstCurrencies = ['USD', 'LKR'];

/**
 * Live exchange rates: free, no key, updated daily. The second address is the backup.
 * If both fail, the saved rates in rates.json are used.
 * Docs: https://github.com/fawazahmed0/exchange-api
 */
export const rateSources = [
  'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.min.json',
  'https://latest.currency-api.pages.dev/v1/currencies/usd.min.json',
];

/** Travel tips page: change the date whenever you check the visa, train and safety facts again. */
export const tipsChecked = '2026-12-29';
export const etaWebsite = 'https://eta.gov.lk/';

/**
 * GitHub Pages serves the site from /tourism-site.
 * On a client's own domain, set site to that domain and base to '/'.
 */
export const hosting = {
  site: 'https://alaricxshiran.github.io',
  base: '/tourism-site',
};
