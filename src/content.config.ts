import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const text = z.object({
  title: z.string(),
  seoTitle: z.string(),
  seoDescription: z.string(),
  summary: z.string(),
  overview: z.string(),
  from: z.string(),
  highlights: z.array(z.string()),
  itinerary: z.array(z.object({ title: z.string(), details: z.string() })),
  included: z.array(z.string()),
  excluded: z.array(z.string()),
  faqs: z.array(z.object({ q: z.string(), a: z.string() })),
  photoAlts: z.array(z.string()),
});

// One file per tour. Prices, photos and map stops are shared; the words exist once per language.
const tours = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/tours' }),
  schema: ({ image }) =>
    z.object({
      order: z.number(),
      days: z.number(),
      priceFrom: z.number(), // USD per person
      type: z.enum(['culture', 'nature', 'wildlife']),
      photos: z.array(image()).min(1), // the first photo is the cover
      stops: z.array(z.object({ name: z.string(), at: z.tuple([z.number(), z.number()]) })), // [longitude, latitude]
      en: text,
      de: text,
    }),
});

export const collections = { tours };
