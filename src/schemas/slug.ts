import { z } from 'zod';
export const CreateSlugSchema = z.object({ original: z.string().min(1) });