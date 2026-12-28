import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { helpCategories, type HelpCategory } from './lib/help-categories';

// Energy Tips articles, edited in Keystatic (collection `tips`).
const tips = defineCollection({
  loader: glob({ pattern: '**/*.mdoc', base: './src/content/tips' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    date: z.coerce.date(),
  }),
});

// Privacy Policy and Terms of Service, edited in Keystatic (collection `legal`).
const legal = defineCollection({
  loader: glob({ pattern: '**/*.mdoc', base: './src/content/legal' }),
  schema: z.object({
    title: z.string(),
    lastUpdated: z.coerce.date(),
  }),
});

// Help articles, edited in Keystatic (collection `help`).
const help = defineCollection({
  loader: glob({ pattern: '**/*.mdoc', base: './src/content/help' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.enum(helpCategories.map((c) => c.value) as [HelpCategory, ...HelpCategory[]]),
    order: z.number().int(),
  }),
});

export const collections = { tips, legal, help };
