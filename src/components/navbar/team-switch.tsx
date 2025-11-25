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
  currentSquadId, // Recebe o ID do squad atualmente na URL
}: {
  teams: Squad[];
  currentSquadId: string;
}) {
  const navigate = useNavigate();

  // Encontra o squad atualmente selecionado com base no ID da URL
  const currentSquad = useMemo(() => {
    return teams.find((team) => team.id === currentSquadId) || teams[0];
  }, [teams, currentSquadId]);

  // Usamos o estado local para gerenciar o squad selecionado para exibição
  const [selectedSquad, setSelectedSquad] = useState<Squad>(currentSquad);

  // Atualiza o estado local sempre que o currentSquadId mudar (via URL)
  useEffect(() => {
    setSelectedSquad(currentSquad);
  }, [currentSquad]);

  const handleSelectTeam = (team: Squad) => {
    // 1. Atualiza o estado local para exibição do nome
    setSelectedSquad(team);

    // 2. Navega para a nova rota com o ID do squad selecionado
    navigate({
      to: "/dashboard/$squadId",
      params: { squadId: team.id },
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button className="p-0 hover:bg-transparent" variant="ghost">
          <span className="flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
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
            // Passa o objeto team inteiro para a função
            onSelect={() => handleSelectTeam(team)}
          >
            {team.name} {/* Opções do dropdown exibem o NOME */}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
