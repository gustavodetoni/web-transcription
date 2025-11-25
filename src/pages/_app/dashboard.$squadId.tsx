import NavBar from "@/components/navbar/navbar";
import { DataTable } from "@/components/table/data-table";
import { useFetchSquads } from "@/http/squad/fetch-squads";
import { useFetchTranscription } from "@/http/transcription/fetch-transcription";
import { createFileRoute } from "@tanstack/react-router";
import { columns } from "./-components/table-columns";
import { DataTableSkeleton } from "@/components/table/data-table-skeleton";
import { useFetchCategory } from "@/http/category/fetch-category";

export const Route = createFileRoute("/_app/dashboard/$squadId")({
  component: RouteComponent,
});

function RouteComponent() {
  const { squadId } = Route.useParams();
  const { data: squadData } = useFetchSquads();
  const { data: transcriptionData, isPending } = useFetchTranscription(squadId);

  const transcription = transcriptionData?.pages.flatMap((page) => page.data);
  const squads = squadData?.data;

  return (
    <div>
      {squads && squadId ? (
        <NavBar squads={squads} currentSquadId={squadId} />
      ) : (
        <div>Carregando dados do Squad...</div>
      )}
      <div className="px-3 py-4">
        {transcription && <DataTable data={transcription} columns={columns} />}
        {isPending && <DataTableSkeleton columns={columns} />}
      </div>
    </div>
  );
}
