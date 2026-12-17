import { z } from 'astro/zod';

const count = z.strictObject({
  done: z.int().nonnegative(),
  total: z.int().positive(),
}).refine(({ done, total }) => done <= total, 'Passed count exceeds the total');

// Only aggregate results may enter the public site. The same checks run when
// importing a snapshot and when testing a manually edited file.
export const playtestSnapshot = z.strictObject({
  schema: z.literal(1),
  tested: z.iso.date(),
  revision: z.string().regex(/^[a-f0-9]{7,40}$/),
  client: z.string().regex(/^\d{1,8}(?:\.\d{1,8}){2,3}$/),
  realm: z.string().regex(/^R[1-9]\d{0,3}$/),
  catalogueSha256: z.hash('sha256'),
  quests: count,
  objectives: count,
  restarts: count,
}).refine(({ quests, objectives }) =>
  objectives.total >= quests.total && objectives.done >= quests.done,
  'Each completed quest must have at least one completed objective');
