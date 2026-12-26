import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    date: z.coerce.date(),
    category: z.enum(['Development', 'Release Notes', 'Lore', 'Community']),
    image: z.string().startsWith('images/'),
    imageAlt: z.string().min(1),
    draft: z.boolean().default(false),
  }),
});

const roadmap = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/roadmap' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    category: z.string().min(1),
    status: z.enum(['planned', 'in-progress', 'validation', 'completed']),
    priority: z.enum(['unassigned', 'low', 'medium', 'high']).default('unassigned'),
    dependencies: z.array(z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)).default([]),
    draft: z.boolean().default(true),
  }),
});
export const collections = { news, roadmap };
