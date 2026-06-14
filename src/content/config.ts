import { defineCollection, z } from 'astro:content';

// Verified Build content collection — typed markdown for every kit.
// Adding a new kit = drop a markdown file into src/content/kits/.
const kits = defineCollection({
  type: 'content',
  schema: z.object({
    number: z.string(), // e.g. "042" — used in URLs and display
    title: z.string(),
    excerpt: z.string(),
    publishedAt: z.coerce.date(),
    category: z.enum(['Workflow', 'Code', 'Prompt', 'Tool', 'Analysis']),
    tools: z.array(z.string()).default([]),
    cost: z.string(), // "Free", "$0.04 / day", etc.
    timeCost: z.string(), // "12 min setup, 0 min/run"
    reproductionStatus: z.enum(['reproduced', 'partial', 'failed']).default('reproduced'),
    sourcePlatform: z.enum(['reddit', 'github', 'hackernews', 'x', 'first-party']),
    sourceUrl: z.string().url(),
    sourceAuthor: z.string(), // "u/sarahcodes" / "@modal-builders" / etc.
    license: z.string().optional(), // "MIT", "Apache 2.0", "Author consent"
    repoUrl: z.string().url().optional(),
    heroImage: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { kits };
