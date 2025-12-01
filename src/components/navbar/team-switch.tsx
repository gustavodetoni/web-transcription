import { ChevronsUpDown } from "lucide-react";
import { useNavigate } from "@tanstack/react-router"; // Importar useNavigate do router

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { Squad } from "@/schemas/squad";
import { useState, useMemo, useEffect } from "react";

export default function TeamSwitcher({
  teams,
  currentSquadId,
}: {
  teams: Squad[];
  currentSquadId: string;
}) {
  const navigate = useNavigate();

  const currentSquad = useMemo(() => {
    return teams.find((team) => team.id === currentSquadId) || teams[0];
  }, [teams, currentSquadId]);

  const [selectedSquad, setSelectedSquad] = useState<Squad>(currentSquad);

  useEffect(() => {
    setSelectedSquad(currentSquad);
  }, [currentSquad]);

  const handleSelectTeam = (team: Squad) => {
    setSelectedSquad(team);

    navigate({
      to: "/dashboard/$squadId",
      params: { squadId: team.id },
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button className="p-0 hover:bg-transparent" variant="ghost">
          <span className="flex size-8 items-center justify-center rounded-full bg-muted text-primary">
            {selectedSquad.name.charAt(0).toUpperCase()}
          </span>
          <div className="flex flex-col gap-0.5 leading-none">
            <span className="">{selectedSquad.name}</span> {/* Exibe o NOME */}
          </div>
          <ChevronsUpDown className="text-muted-foreground/80" size={14} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        {teams.map((team) => (
          <DropdownMenuItem
            key={`team-${team.id}`}
            onSelect={() => handleSelectTeam(team)}
          >
            {team.name}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
