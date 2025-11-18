import { useFetchTranscription } from "@/http/transcription/fetch-transcription";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_app/dashboard")({
  component: RouteComponent,
});

function RouteComponent() {
  const { data } = useFetchTranscription(
    "94beb95c-1bd2-4e60-b08d-9f9de0d5dca6",
  );

  console.log(data);

  return <div></div>;
}
