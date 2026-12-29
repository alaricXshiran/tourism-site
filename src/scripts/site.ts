import { rateSources } from '../config/site';
import { formatPrice } from '../lib/price';

// Small behaviours shared by every page: menu, dark mode, currency.
const root = document.documentElement;
const save = (key: string, value: string) => { try { localStorage.setItem(key, value); } catch {} };
const load = (key: string) => { try { return localStorage.getItem(key); } catch { return null; } };

const menuBtn = document.querySelector<HTMLButtonElement>('[data-menu]')!;
const setMenu = (open: boolean) => menuBtn.setAttribute('aria-expanded', String(open));
menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') { setMenu(false); menuBtn.focus(); }
});

const themeSwitch = document.querySelector('[data-theme-toggle]')!;
const showTheme = () => themeSwitch.setAttribute('aria-checked', String(root.dataset.theme === 'dark'));
showTheme();
themeSwitch.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  showTheme();
  save('theme', root.dataset.theme);
});

// Currency. The page comes with saved rates, so prices change at once. Then today's rates
// are fetched (once a day per visitor, and only if a currency other than USD is chosen).
let rates: Record<string, number> = JSON.parse(document.body.dataset.rates!);
const select = document.querySelector<HTMLSelectElement>('[data-currency]')!;
const currencyCode = document.querySelector('[data-currency-code]')!;
const showPrices = () => {
  currencyCode.textContent = select.value;
  document.querySelectorAll<HTMLElement>('[data-usd]').forEach((el) => {
    el.textContent = formatPrice(Number(el.dataset.usd), rates[select.value], select.value, root.lang);
  });
};

const useRates = (fresh: Record<string, unknown>) => {
  for (const code of Object.keys(rates)) {
    const rate = fresh[code.toLowerCase()];
    if (typeof rate === 'number' && rate > 0) rates[code] = rate;
  }
};
let liveRates: Promise<void> | undefined;
const loadLiveRates = async () => {
  const today = new Date().toISOString().slice(0, 10);
  try {
    const kept = JSON.parse(load('rates') ?? 'null');
    if (kept?.day === today) return useRates(kept.usd);
  } catch {}
  for (const url of rateSources) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(6000) });
      const { usd } = await res.json();
      if (!res.ok || typeof usd?.lkr !== 'number') continue;
      useRates(usd);
      const lower = Object.fromEntries(Object.entries(rates).map(([code, rate]) => [code.toLowerCase(), rate]));
      return save('rates', JSON.stringify({ day: today, usd: lower }));
    } catch {}
  }
};
const showCurrency = async () => {
  showPrices();
  if (select.value === 'USD') return;
  await (liveRates ??= loadLiveRates());
  showPrices();
};
const saved = load('currency');
if (saved && rates[saved]) select.value = saved;
if (select.value !== 'USD') showCurrency();
select.addEventListener('change', () => { save('currency', select.value); showCurrency(); });

// The language menu closes on Escape or a click elsewhere.
const langMenu = document.querySelector<HTMLDetailsElement>('[data-lang-menu]')!;
document.addEventListener('click', (e) => { if (!langMenu.contains(e.target as Node)) langMenu.open = false; });
langMenu.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || !langMenu.open) return;
  e.stopPropagation();
  langMenu.open = false;
  langMenu.querySelector('summary')!.focus();
});
