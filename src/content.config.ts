import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const faqSchema = z.object({
  q: z.string(),
  a: z.string(),
});

const reviews = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/reviews' }),
  schema: z.object({
    title: z.string(),
    providerName: z.string(),
    tagline: z.string(),
    tldr: z.string(),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date(),
    rating: z.number().min(0).max(10),
    ratingCount: z.number().int().positive().default(18),
    establishedYear: z.number().int(),
    entityTransparency: z.string(),
    protocols: z.array(z.string()),
    aiUnlock: z.object({
      chatgpt: z.boolean(),
      claude: z.boolean(),
      gemini: z.boolean(),
    }),
    streamingUnlock: z.object({
      netflix: z.boolean(),
      disney: z.boolean(),
      youtube4k: z.boolean(),
    }),
    peakMetrics: z.object({
      telecomLatencyMs: z.number(),
      unicomLatencyMs: z.number(),
      mobileLatencyMs: z.number(),
      packetLossPct: z.number(),
      peakBandwidthMbps: z.number(),
    }),
    pricing: z.object({
      minMonthlyCny: z.number(),
      minAnnualCny: z.number().optional(),
      trafficGb: z.number(),
      refundPolicy: z.string(),
    }),
    pros: z.array(z.string()),
    cons: z.array(z.string()),
    bestFor: z.array(z.string()),
    goSlug: z.string(),
    promoCode: z.string().optional(),
    promoNote: z.string().optional(),
    faqs: z.array(faqSchema).default([]),
  }),
});

const rankings = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/rankings' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    tldr: z.string(),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date(),
    scenario: z.enum(['ai', 'ecommerce', 'streaming', 'budget']),
    featuredReviews: z.array(z.string()),
    faqs: z.array(faqSchema).default([]),
  }),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    tldr: z.string(),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date(),
    category: z.enum(['client', 'protocol', 'diagnostics']),
    difficulty: z.enum(['入门', '进阶', '专业']),
    estimatedMinutes: z.number().int().positive(),
    howToSteps: z
      .array(
        z.object({
          name: z.string(),
          text: z.string(),
        })
      )
      .default([]),
    faqs: z.array(faqSchema).default([]),
  }),
});

const solutions = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/solutions' }),
  schema: z.object({
    title: z.string(),
    navLabel: z.string(),
    description: z.string(),
    tldr: z.string(),
    keywords: z.array(z.string()),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date(),
    difficulty: z.enum(['入门', '进阶', '专业']),
    estimatedMinutes: z.number().int().positive(),
    howToSteps: z
      .array(
        z.object({
          name: z.string(),
          text: z.string(),
        })
      )
      .default([]),
    faqs: z.array(faqSchema).default([]),
  }),
});

const matrixPageSchema = z.object({
  title: z.string(),
  navLabel: z.string(),
  description: z.string(),
  tldr: z.string(),
  category: z.enum(['best', 'wiki', 'help', 'about']),
  keywords: z.array(z.string()),
  publishedAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
  difficulty: z.enum(['入门', '进阶', '专业']).default('入门'),
  estimatedMinutes: z.number().int().positive().default(6),
  howToSteps: z
    .array(
      z.object({
        name: z.string(),
        text: z.string(),
      })
    )
    .default([]),
  faqs: z.array(faqSchema).default([]),
});

const best = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/best' }),
  schema: matrixPageSchema,
});

const wiki = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/wiki' }),
  schema: matrixPageSchema,
});

const help = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/help' }),
  schema: matrixPageSchema,
});

const about = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/about' }),
  schema: matrixPageSchema,
});

export const collections = { reviews, rankings, guides, solutions, best, wiki, help, about };
