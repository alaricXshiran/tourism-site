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

type Rates = Record<string, { rate: number; symbol: string }>;
const rates: Rates = JSON.parse(document.body.dataset.rates!);
const select = document.querySelector<HTMLSelectElement>('[data-currency]')!;
const showPrices = (code: string) => {
  const { rate, symbol } = rates[code];
  document.querySelectorAll<HTMLElement>('[data-usd]').forEach((el) => {
    const raw = Number(el.dataset.usd) * rate;
    const step = code === 'INR' ? 100 : 1; // rupee prices are rounded to the nearest hundred
    el.textContent = symbol + (Math.round(raw / step) * step).toLocaleString(root.lang);
  });
};
const saved = load('currency');
if (saved && rates[saved]) { select.value = saved; showPrices(saved); }
select.addEventListener('change', () => { showPrices(select.value); save('currency', select.value); });
