import { z } from "zod";

export const MetaResponseSchema = z.object({
  page: z.number(),
  pageSize: z.number(),
  total: z.number(),
  totalPages: z.number(),
  hasNextPage: z.boolean(),
  hasPreviousPage: z.boolean(),
});

export type MetaResponse = z.infer<typeof MetaResponseSchema>;
