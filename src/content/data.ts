import { z } from 'zod';
import data from './portfolio.json';

const text = z.string().trim().min(1);
const url = z.url({ protocol: /^https$/ });
const event = z.object({
  name: text, date: z.iso.date(), placement: text, scope: text,
  endDate: z.iso.date().optional(), category: text.optional(),
  field: text.optional(), team: text, coverage: url, source: text,
  certificate: z.object({
    file: z.string().regex(/^[a-z0-9-]+\.webp$/),
    alt: text
  }).nullable()
});
const project = z.object({ name: text, description: text, url });

export type Competition = z.infer<typeof event>;
export type Project = z.infer<typeof project>;

export const { profiles, certifications, events, projects } = z.object({
  profiles: z.object({ GitHub: url, LinkedIn: url }),
  certifications: z.array(z.object({
    name: text,
    title: text,
    badge: z.string().regex(/^[a-z0-9-]+\.(webp|svg)$/),
    credential: url.nullable()
  })).min(1),
  events: z.array(event).min(1),
  projects: z.array(project).min(1)
}).parse(data);
