import { z } from "zod";

export const SquadSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  language: z.string(),
});

export type Squad = z.infer<typeof SquadSchema>;
