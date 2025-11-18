import { z } from "zod";

export const TranscriptionSchema = z.object({
  id: z.string(),
  title: z.string(),
  name: z.string(),
  duration: z.number(),
  squadId: z.string(),
  category: z.string(),
  status: z.enum(["COMPLETED", "PENDING", "PROCESSING", "FAILED"]),
  keywords: z.string(),
  resume: z.string(),
  pinned: z.boolean(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
  deletedAt: z.string().datetime().nullable(),
  isDeleted: z.boolean(),
});

export type Transcription = z.infer<typeof TranscriptionSchema>;
