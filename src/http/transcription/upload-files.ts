import { FetcherAdapter } from "@/infra/adapter/fetcher";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useUploadingAudios(squadId: string) {
  const queryClient = useQueryClient();
  const form = new FormData();
  const http = new FetcherAdapter();

  return useMutation({
    mutationFn: async (files: File[]) => {
      files.forEach((file) => {
        form.append("files", file);
      });

      const response = await http.postFiles(
        `/transcriptions/upload-files/${squadId}`,
        form,
      );

      if (!response.ok) {
        throw new Error("Erro ao enviar arquivos");
      }

      return await response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["fetch-transcription"] });
    },
  });
}
