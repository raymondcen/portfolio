import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Use a quoted "YYYY-MM" date');
const tags = z.array(z.string().min(1)).min(1);
const endNotBeforeStart = (d: { start: string; end?: string }) => !d.end || d.end >= d.start;
const endError = { message: 'end must not be before start', path: ['end'] };

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string().min(1),
        start: month,
        context: z.enum(['capstone', 'course', 'hackathon', 'personal']),
        /** 1 means solo */
        teamSize: z.number().int().positive(),
        summary: z.string().min(1),
        tags,
        status: z.enum(['complete', 'archived', 'in-progress']),

        /** Equal to start for a single-month project, absent means present */
        end: month.optional(),
        /** Course number or event name and length */
        contextDetail: z.string().optional(),
        /** Nuance the number cannot carry */
        teamNote: z.string().optional(),
        role: z.string().optional(),
        /** Prefix "Team result:" when it is not solely mine */
        metric: z.string().optional(),
        github: z.url().optional(),
        devpost: z.url().optional(),
        live: z.url().optional(),
        video: z.url().optional(),
        image: z.object({ src: image(), alt: z.string().min(1) }).optional(),
      })
      .refine(endNotBeforeStart, endError),
});

const experience = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experience' }),
  schema: z
    .object({
      /** The role */
      title: z.string().min(1),
      organization: z.string().min(1),
      location: z.string().min(1),
      start: month,
      /** Employment or enrollment type */
      type: z.string().min(1),
      /** One line */
      summary: z.string().min(1),
      tags,

      /** Absent means present */
      end: month.optional(),
      teamSize: z.number().int().positive().optional(),
      /** Assigned team role, distinct from the title */
      role: z.string().optional(),
      github: z.url().optional(),
    })
    .refine(endNotBeforeStart, endError),
});

/** One "Currently" strip cell. The main line links to url when it has one. */
const currentlyItem = z.object({ title: z.string().min(1), detail: z.string().min(1), url: z.url().optional() });

/** One entry, index.md. The body is the bio. Photos live in src/assets/about/ and show in array order. */
const about = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/about' }),
  schema: ({ image }) =>
    z.object({
      photos: z.array(z.object({ src: image(), alt: z.string().min(1).optional() })).default([]),
      /** The strip renders only when this exists */
      currently: z
        .object({
          /** Fallback shown before live now-playing data loads */
          listening: currentlyItem,
          watching: currentlyItem,
          reading: currentlyItem,
          hike: currentlyItem,
        })
        .optional(),
    }),
});

export const collections = { projects, experience, about };
