import { useQuery } from "@tanstack/react-query";
import { FetcherAdapter } from "../../infra/adapter/fetcher";

import type { FecthSquadResponse } from "./@types/fetch-squad-response";

export function useFetchSquads() {
  const http = new FetcherAdapter();

  return useQuery({
    queryKey: ["fetch-squads"],
    queryFn: async () => {
      const response = await http.get("/squads");

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      return data as FecthSquadResponse;
    },
  });
}
