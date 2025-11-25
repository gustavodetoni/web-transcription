import { z } from "zod";

export const CreateCategorySchema = z.object({
  name: z.string().min(1, "Nome é obrigatorio"),
  description: z.string().min(1, "Descrição é obrigatorio"),
  squadId: z.string().min(1),
});

export type CreateCategory = z.infer<typeof CreateCategorySchema>;
