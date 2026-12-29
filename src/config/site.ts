/**
 * EVERYTHING YOU CHANGE FOR A NEW CLIENT IS IN THIS FILE.
 * Brand, WhatsApp number, colours, currency rates and web address.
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

/** 1 USD in each currency. Set by hand from rates on 28 December 2026; update now and then. */
export const currencies = {
  USD: { rate: 1, symbol: '$' },
  EUR: { rate: 0.94, symbol: '€' },
  GBP: { rate: 0.78, symbol: '£' },
  INR: { rate: 93.2, symbol: '₹' },
} as const;

/**
 * GitHub Pages serves the site from /tourism-site.
 * On a client's own domain, set site to that domain and base to '/'.
 */
export const hosting = {
  site: 'https://alaricxshiran.github.io',
  base: '/tourism-site',
};
