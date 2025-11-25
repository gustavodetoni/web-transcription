import { FetcherAdapter } from "@/infra/adapter/fetcher";
import {
  CreateCategorySchema,
  type CreateCategory,
} from "@/schemas/create-category";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useCreateCategory() {
  const http = new FetcherAdapter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateCategory) => {
      const payload = CreateCategorySchema.parse(data);

      console.log("payload", payload);

      const response = await http.post("/categories", payload);

      if (!response.ok) {
        throw new Error("Erro ao criar categoria");
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["fetch-categories"] });
    },
  });
}
