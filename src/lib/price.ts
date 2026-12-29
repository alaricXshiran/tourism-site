/** Formats a USD price in any currency, the way the reader's language writes it. */
export function formatPrice(usd: number, rate: number, code: string, lang: string) {
  let value = usd * rate;
  // Large amounts are rounded to three digits, so 54,217 becomes 54,200.
  if (value >= 1000) {
    const step = 10 ** (Math.floor(Math.log10(value)) - 2);
    value = Math.round(value / step) * step;
  }
  return new Intl.NumberFormat(lang, { style: 'currency', currency: code, maximumFractionDigits: 0, minimumFractionDigits: 0 }).format(value);
}
