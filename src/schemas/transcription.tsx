import { z } from "zod";

export const StatusTranscriptionSchema = z.enum([
  "COMPLETED",
  "CATEGORIZING",
  "TRANSCRIBING",
  "UPLOADING",
  "ERROR",
]);

export type StatusTranscription = z.infer<typeof StatusTranscriptionSchema>;

export const TranscriptionSchema = z.object({
  id: z.string(),
  title: z.string(),
  name: z.string(),
  duration: z.number(),
  squadId: z.string(),
  category: z.string(),
  status: StatusTranscriptionSchema.nullable(),
  keywords: z.string(),
  resume: z.string(),
  pinned: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
  deletedAt: z.date().nullable(),
  isDeleted: z.boolean(),
});

export type Transcription = z.infer<typeof TranscriptionSchema>;
