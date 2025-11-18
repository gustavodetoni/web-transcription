import { z } from "zod";

export const LoginSchema = z.object({
  email: z
    .string()
    .transform((val) => val.toLowerCase())
    .pipe(
      z.email({
        message: "Insira um e-mail válido",
      }),
    ),
  password: z.string().min(1, {
    message: "Insira uma senha",
  }),
});

export type loginSchema = z.infer<typeof LoginSchema>;
