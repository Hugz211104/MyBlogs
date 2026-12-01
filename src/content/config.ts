import { defineCollection, z } from 'astro:content';

const tipsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string().min(1),
    date: z.coerce.date(),
    project: z.string().min(1),
    tags: z.array(z.string().min(1)).min(1),
    summary: z.string().min(1),
    cover: z.string().min(1).optional(),
    badge: z.string().min(1).optional(),
    draft: z.boolean().optional().default(false),
  }),
});

const buildsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string().min(1),
    date: z.coerce.date(),
    game: z.string().min(1),
    role: z.string().min(1),
    tags: z.array(z.string().min(1)).min(1),
    summary: z.string().min(1),
    cover: z.string().min(1).optional(),
    badge: z.string().min(1).optional(),
    draft: z.boolean().optional().default(false),
  }),
});

const toolsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string().min(1),
    date: z.coerce.date(),
    version: z.string().min(1),
    os: z.array(z.string().min(1)).min(1),
    youtube_id: z.string().min(1).optional(),
    drive_url: z.string().url(),
    sha256: z
      .string()
      .regex(/^[a-fA-F0-9]{64}$/, 'sha256 must be a valid 64-character hex string'),
    summary: z.string().min(1),
    cover: z.string().min(1).optional(),
    badge: z.string().min(1).optional(),
    video_preview: z.string().min(1).optional(),
    filename: z.string().min(1).optional(),
    github_release_url: z.string().url().optional(),
    tags: z.array(z.string().min(1)).optional().default(['Tool']),
    draft: z.boolean().optional().default(false),
  }),
});

const communityBuildsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string().min(1),
    date: z.coerce.date(),
    author: z.string().min(1),
    rating: z.number().optional().default(0),
    ratingCount: z.number().optional().default(0),
    views: z.number().optional().default(0),
    isPremium: z.boolean().optional().default(false),
    difficulty: z.string().optional().default(''),
    roles: z.array(z.string()).optional().default([]),
    bestFor: z.array(z.string()).optional().default([]),
    weapons: z
      .array(
        z.object({
          name: z.string(),
          icon: z.string().optional().default(''),
        })
      )
      .optional()
      .default([]),
    weaponSet: z
      .object({
        name: z.string(),
        icon: z.string().optional().default(''),
      })
      .optional(),
    armorSet: z
      .object({
        name: z.string(),
        icon: z.string().optional().default(''),
      })
      .optional(),
    priorityStats: z.array(z.string()).optional().default([]),
    innerWays: z
      .array(
        z.object({
          name: z.string(),
          icon: z.string().optional().default(''),
          description: z.string().optional().default(''),
        })
      )
      .optional()
      .default([]),
    mysticArts: z
      .array(
        z.object({
          name: z.string(),
          icon: z.string().optional().default(''),
          description: z.string().optional().default(''),
        })
      )
      .optional()
      .default([]),
    summary: z.string().optional().default(''),
    sourceUrl: z.string().url().optional(),
    draft: z.boolean().optional().default(false),
  }),
});

export const collections = {
  tips: tipsCollection,
  builds: buildsCollection,
  'community-builds': communityBuildsCollection,
  tools: toolsCollection,
};
