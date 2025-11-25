import {
  createFileRoute,
  useNavigate,
  useRouter,
} from "@tanstack/react-router";
import { useFetchSquads } from "@/http/squad/fetch-squads";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_app/dashboard/")({
  component: RouteComponent,
});

function RouteComponent() {
  const router = useRouter();
  const navigate = useNavigate();
  const { data, isLoading } = useFetchSquads();

  const squads = data?.data || [];

  useEffect(() => {
    if (squads.length > 0) {
      navigate({
        to: "/dashboard/$squadId",
        params: { squadId: squads[0].id },
        replace: true,
      });
    }
  }, [squads, router, navigate]);

  return (
    <div className="flex h-screen w-full flex-col items-center justify-center gap-4 text-center">
      {isLoading ? (
        <span className="text-lg font-medium">Carregando...</span>
      ) : (
        <>
          <span className="text-lg font-medium">
            Nenhum squad encontrado. Crie um novo.
          </span>

          <Button
            className="rounded-lg bg-primary px-4 py-2 text-white"
            onClick={() => console.log("criar squad")}
          >
            Criar Squad
          </Button>
        </>
      )}
    </div>
  );
}
