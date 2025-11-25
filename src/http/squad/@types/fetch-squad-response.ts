import type { MetaResponse } from "@/schemas/meta";
import type { Squad } from "@/schemas/squad";

export type FecthSquadResponse = {
  data: Squad[];
  meta: MetaResponse;
};
