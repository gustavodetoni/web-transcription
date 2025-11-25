import { useQuery } from "@tanstack/react-query";
import { FetcherAdapter } from "../../infra/adapter/fetcher";
import type { Category } from "@/schemas/category";

export function useFetchCategory(squadId: string) {
  const http = new FetcherAdapter();

  return useQuery({
    queryKey: ["fetch-categories", squadId],
    queryFn: async () => {
      const response = await http.get(`/categories/${squadId}`);

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      return data as Category[];
    },
  });
}
