# Serendib Trails: Sri Lanka tour website

A fast static tour website in English and German. Tours are shown with prices and routes, and every button leads to WhatsApp.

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
| Brand name, WhatsApp number, email, licence number, colours, currency rates, web address | `src/config/site.ts` |
| Tours: prices, photos, itinerary, FAQ in both languages | `src/content/tours/`, one file per tour |
| All other text | `src/i18n/ui.ts` |
| Photos | `src/assets/photos/` (they are compressed automatically) |
| Photo credits | `src/assets/photos/credits.json` |

To add a tour, copy a file in `src/content/tours/`, rename it and edit it. The file name becomes the page address.

Before going live for a real client:

1. Set `whatsapp`, `email` and `licence` in `src/config/site.ts`, and set `demo` to `false`.
2. Replace the sample reviews in `src/i18n/ui.ts` with real ones, and check that the booking terms there (deposit, free cancellation) match the client's.
3. Replace the demo photos with the client's own.
4. Set `site` to the client's domain and `base` to `'/'`. Use Cloudflare Pages for a business, because GitHub Pages is not meant for commercial sites.

## Publish the demo on GitHub Pages

1. On GitHub, open Settings, then Pages, and choose **GitHub Actions** as the source.
2. Push to the `main` branch. The site appears at https://alaricxshiran.github.io/tourism-site/
