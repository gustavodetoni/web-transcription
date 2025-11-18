import type { MetaResponse } from "@/schemas/meta";
import type { Transcription } from "@/schemas/transcription";

export type FetchTranscriptionResponse = {
  data: Transcription[];
  meta: MetaResponse;
};
