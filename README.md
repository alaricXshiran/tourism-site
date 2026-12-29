# Serendib Trails: Sri Lanka tour website

A fast static tour website in 11 languages, with prices in 153 currencies. Tours are shown with prices and routes, and every button leads to WhatsApp.

## Run it

You need Node.js 22.23.4 or newer.

```bash
npm install     # once
npm run dev     # opens a live preview at http://localhost:4321/tourism-site/
npm run build   # makes the finished site in the dist folder
```

## Change it for a client

| What | Where |
|---|---|
| Brand name, WhatsApp number, email, licence number, colours, web address | `src/config/site.ts` |
| Tour prices (in USD), length, photos and route | `src/content/tours/`, one file per tour |
| Tour words: title, itinerary, FAQ | `src/content/tour-text/`, one file per language |
| Place guides: photo and matching tours | `src/content/places/`, one file per place |
| Place guide words | `src/content/place-text/`, one file per language |
| Travel tips, common questions and all other text | `src/i18n/`, one file per language |
| Photos | `src/assets/photos/` (they are compressed automatically) |
| Photo credits | `src/assets/photos/credits.json` |

To add a tour, copy a file in `src/content/tours/`, rename it and edit it. The file name becomes the page address. Then add its words under the same name in `src/content/tour-text/en.yaml`. A language without its own words for that tour shows the English ones. Place guides work the same way.

Every tour starts at Katunayake airport (CMB). The route on the map comes from `stops` in the tour file, and the start shown on the page is `from` in the tour words.

## Keep the travel tips up to date

The visa, train and safety facts on the Travel tips page were checked on the date in `tipsChecked` in `src/config/site.ts`. Check them again now and then, change `sections` under `tips` in the `src/i18n/` files if needed, and update that date. The first to change will probably be the Kandy to Nanu Oya railway line, which is due to reopen during 2027. The visa rules are at https://eta.gov.lk/.

## Languages

English is the default and comes first in the menu. The rest are in alphabetical order: Chinese, Dutch, French, German, Hindi, Italian, Japanese, Polish, Russian, Spanish.

To add one, add a line in `src/i18n/languages.ts`, copy `src/i18n/en.ts`, `src/content/tour-text/en.yaml` and `src/content/place-text/en.yaml` to the new language code, translate them, and add the new file to `src/i18n/ui.ts`.

The translations have not been checked by native speakers. Have them checked before a real client goes live.

## Currencies

Prices are written in USD. The menu shows USD first, LKR second, then every other currency by code. Change the first ones with `firstCurrencies` in `src/config/site.ts`.

When a visitor picks another currency, the page fetches that day's rates from the free [currency-api](https://github.com/fawazahmed0/exchange-api), which needs no key. Rates are kept for the day. If the service cannot be reached, the saved rates in `src/config/rates.json` are used.

Before going live for a real client:

1. Set `whatsapp`, `email` and `licence` in `src/config/site.ts`, and set `demo` to `false`.
2. Replace the sample reviews in each file in `src/i18n/` with real ones, and check that the booking terms there (deposit, free cancellation) match the client's.
3. Replace the demo photos with the client's own.
4. Set `site` to the client's domain and `base` to `'/'`. Use Cloudflare Pages for a business, because GitHub Pages is not meant for commercial sites.

## Publish the demo on GitHub Pages

1. On GitHub, open Settings, then Pages, and choose **GitHub Actions** as the source.
2. Push to the `main` branch. The site appears at https://alaricxshiran.github.io/tourism-site/
