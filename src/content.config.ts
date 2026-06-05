import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";
import { loadReading } from "@/lib/reading";

const work = defineCollection({
  loader: glob({ base: "./src/content/work", pattern: "**/*.mdx" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    role: z.string(),
    context: z.string(),
    platform: z.string(),
    year: z.string().optional(),
    tags: z.array(z.string()),
    href: z.string().url().optional(),
    heroImage: z.string(),
    gallery: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    order: z.number(),
  }),
});

const writings = defineCollection({
  loader: glob({ base: "./src/content/writings", pattern: "**/*.mdx" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    publishedAt: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

// Aggregated articles, fetched + ranked at build time (see src/lib/reading.ts).
const reading = defineCollection({
  loader: async () => await loadReading(),
  schema: z.object({
    title: z.string(),
    link: z.string().url(),
    source: z.string(),
    publishedAt: z.string().optional(),
    summary: z.string(),
    score: z.number(),
  }),
});

export const collections = { work, writings, reading };
