import { defineCollection, reference } from 'astro:content';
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

// One file per tour, for what is the same in every language: price, photos and map stops.
const tours = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/tours' }),
  schema: ({ image }) =>
    z.object({
      order: z.number(),
      days: z.number(),
      priceFrom: z.number(), // USD per person
      type: z.enum(['culture', 'nature', 'wildlife', 'beach']),
      photos: z.array(image()).min(1), // the first photo is the cover
      stops: z.array(z.object({ name: z.string(), at: z.tuple([z.number(), z.number()]) })), // [longitude, latitude]
    }),
});

// One file per language, with the words of every tour in it.
const tourText = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/tour-text' }),
  schema: z.record(z.string(), text),
});

const placeWords = z.object({
  title: z.string(),
  seoTitle: z.string(),
  seoDescription: z.string(),
  summary: z.string(),
  body: z.string(),
  see: z.array(z.string()),
  when: z.string(),
  stay: z.string(),
  reach: z.string(),
  tip: z.string(),
});

// Place guides work the same way: one file per place, and one file of words per language.
const places = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/places' }),
  schema: ({ image }) => z.object({ order: z.number(), photo: image(), tours: z.array(reference('tours')) }),
});
const placeText = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/place-text' }),
  schema: z.record(z.string(), placeWords),
});

export const collections = { tours, tourText, places, placeText };
