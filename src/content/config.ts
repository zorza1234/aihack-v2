import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('AIHack.in Staff'),
    // Content pillar this guide belongs to.
    category: z.enum([
      'availability-pricing',
      'practical-guides',
      'vernacular-ai',
      'tool-comparisons',
    ]),
    tags: z.array(z.string()).default([]),
    // Which homepage "What's New" slot this post occupies, if any.
    // Only one live post per value should be tagged at a time; the
    // homepage template just grabs the latest match for each slot.
    spotlight: z
      .enum(['none', 'trending', 'today', 'new-in-india', 'best-value'])
      .default('none'),
    cover_image: z.string().optional(),
    cover_image_alt: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const tools = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/tools' }),
  schema: z.object({
    name: z.string(),
    category: z.enum([
      'chat-assistant',
      'coding',
      'writing',
      'image-video',
      'productivity',
      'vernacular-indic',
      'exam-study',
    ]),
    indiaAvailability: z.enum([
      'available',
      'available-limited',
      'waitlist',
      'not-available',
    ]),
    priceINR: z.string(), // e.g. "Free", "₹1,999/mo", "₹0–₹1,700/mo"
    officialLink: z.string().url(),
    thumbnail: z.string().optional(),
    thumbnail_alt: z.string().optional(),
    summary: z.string(),
    featured: z.boolean().default(false),
  }),
});

export const collections = { posts, tools };
