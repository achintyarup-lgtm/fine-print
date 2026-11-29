import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    standfirst: z.string().optional(),
    description: z.string().optional(),
    seoTitle: z.string().optional(),
    date: z.string(), 
    cover: z.string().optional(),
    card: z.string().optional(),
    ogImage: z.string().optional(),
    draft: z.boolean().default(false),
    section: z.enum(['investigations', 'long-read']).default('long-read'),
    longread: z.boolean().default(false),
    channel: z.string().optional(),
    canonical: z.string().optional(),
    coverAlt: z.string().optional(),
  }),
});

export const collections = { blog };
