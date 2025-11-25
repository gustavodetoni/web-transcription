import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import TeamSwitcher from "./team-switch";
import type { Squad } from "@/schemas/squad";
import UploadingButton from "@/pages/_app/-components/upload-files";

export default function NavBar({
  squads,
  currentSquadId,
}: {
  squads: Squad[];
  currentSquadId: string;
}) {
  return (
    <header className="border-b px-4 md:px-6">
      <div className="flex h-16 items-center justify-between gap-4">
        <div className="flex flex-1 items-center gap-2">
          <TeamSwitcher teams={squads} currentSquadId={currentSquadId} />
        </div>
        <div className="flex flex-1 items-center justify-end gap-2">
          <UploadingButton squadId={currentSquadId} />
          <Button className="text-sm max-sm:aspect-square max-sm:p-0" size="sm">
            <Plus
              aria-hidden="true"
              className="sm:-ms-1 opacity-60"
              size={16}
            />
            <span className="max-sm:sr-only">Criar Categoria</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
