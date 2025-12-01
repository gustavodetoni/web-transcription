import { useInfiniteQuery } from "@tanstack/react-query";
import { FetcherAdapter } from "../../infra/adapter/fetcher";

import type { FetchTranscriptionRequest } from "./@types/fetch-transcription-request";
import type { FetchTranscriptionResponse } from "./@types/fetch-transcription-response";

export function useFetchTranscription(
  squadId: string,
  query?: FetchTranscriptionRequest,
) {
  const http = new FetcherAdapter();

  return useInfiniteQuery<FetchTranscriptionResponse>({
    queryKey: ["fetch-transcription", squadId, query],
    queryFn: async ({ pageParam = 1 }) => {
      const searchParams = new URLSearchParams();

      searchParams.set("page", pageParam.toString());

      if (query?.search) {
        searchParams.set("search", query.search);
      }

      if (query?.category) {
        searchParams.set("category", query.category);
      }

      if (typeof query?.pinned === "boolean") {
        searchParams.set("pinned", String(query.pinned));
      }

      const response = await http.get(
        `/transcriptions/${squadId}?${searchParams.toString()}`,
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      return data as FetchTranscriptionResponse;
    },

    getNextPageParam: (lastPage: FetchTranscriptionResponse) => {
      if (lastPage.meta.hasNextPage) {
        return lastPage.meta.page + 1;
      }
      return undefined;
    },
    initialPageParam: 1,
    refetchInterval: 2000,
  });
}
