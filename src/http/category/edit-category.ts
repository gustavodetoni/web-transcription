import { FetcherAdapter } from "@/infra/adapter/fetcher";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useEditCategory() {
  const http = new FetcherAdapter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      name,
      description,
    }: {
      id: string;
      name: string;
      description?: string;
    }) => {
      const response = await http.put(`/categories/${id}`, {
        name,
        description,
      });

      if (!response.ok) {
        throw new Error("Erro ao criar categoria");
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["fetch-categories"] });
    },
  });
}
