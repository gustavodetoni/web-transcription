import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

export const env = createEnv({
  clientPrefix: "VITE_",
  client: {
    VITE_API_URL: z.string().min(1),
    VITE_JWT_NAME: z.string().min(1),
    VITE_SESSION_SECRET: z.string().min(1),
  },
  runtimeEnv: {
    VITE_API_URL: import.meta.env.VITE_API_URL,
    VITE_JWT_NAME: import.meta.env.VITE_JWT_NAME,
    VITE_SESSION_SECRET: import.meta.env.VITE_SESSION_SECRET,
  },
  emptyStringAsUndefined: true,
});
