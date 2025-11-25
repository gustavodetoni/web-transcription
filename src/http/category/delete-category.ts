import { FetcherAdapter } from "@/infra/adapter/fetcher";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useDeleteCategory() {
  const http = new FetcherAdapter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const response = await http.delete(`/categories/${id}`);

      if (!response.ok) {
        throw new Error("Erro ao deletar categoria");
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["fetch-categories"] });
    },
  });
}
