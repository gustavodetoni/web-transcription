import { DataTableColumnHeader } from "@/components/table/data-table-column-header";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { formatRelativeTime } from "@/lib/format";
import {
  StatusTranscriptionSchema,
  type Transcription,
} from "@/schemas/transcription";
import type { ColumnDef } from "@tanstack/react-table";
import {
  CircleAlert,
  CircleCheckBig,
  CircleFadingArrowUp,
  CircleGauge,
  CircleX,
  FileHeadphone,
  Loader,
  Sparkles,
  Star,
} from "lucide-react";

export const columns: ColumnDef<Transcription>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Arquivo" />
    ),
    cell: ({ row }) => {
      return (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <div className="flex gap-2 items-center cursor-default">
                <FileHeadphone className="h-4 w-4" />
                {row.original.name.split(".").pop()?.toUpperCase()}
              </div>
            </TooltipTrigger>
            <TooltipContent>
              <p>{row.original.name}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      );
    },
  },
  {
    accessorKey: "title",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Título Gerado pela IA" />
    ),
    cell: ({ row }) => {
      const STATUS = StatusTranscriptionSchema.enum;

      const status = row.original.status;

      const isGenerating =
        status === STATUS.TRANSCRIBING || status === STATUS.CATEGORIZING;

      if (status === STATUS.UPLOADING) {
        return (
          <div className="flex items-center gap-2">
            <Loader className="h-4 w-4 text-white animate-spin" />
            <span className="text-muted-foreground">Agurdando...</span>
          </div>
        );
      }

      if (isGenerating) {
        return (
          <div className="flex items-center gap-2">
            <Sparkles
              className="
                h-4 w-4
                text-violet-200
                drop-shadow-[0_0_6px_rgba(139,92,246,0.8)]
              "
            />
            <span className="text-muted-foreground">Gerando título...</span>
          </div>
        );
      }

      return <p>{row.original.title ? row.original.title : "Sem título"}</p>;
    },
  },
  {
    accessorKey: "category",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Categoria" />
    ),
    cell: ({ row }) => {
      return (
        <Badge
          variant="outline"
          className="min-w-[110px] justify-center px-2 py-1 border-gray-500 font-bold"
        >
          {row.original.category ?? "-"}
        </Badge>
      );
    },
  },
  {
    accessorKey: "status",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Status" />
    ),
    cell: ({ row }) => {
      const STATUS = StatusTranscriptionSchema.enum;

      return (
        <div>
          {row.original.status === STATUS.COMPLETED && (
            <div className="flex gap-2 items-center">
              <CircleCheckBig className="h-4 w-4 text-emerald-600" />
              <p>Concluído</p>
            </div>
          )}
          {row.original.status === STATUS.UPLOADING && (
            <div className="flex gap-2 items-center">
              <CircleFadingArrowUp className="h-4 w-4 text-blue-400 animate-bounce" />
              <p>Uploading</p>
            </div>
          )}
          {row.original.status === STATUS.TRANSCRIBING && (
            <div className="flex gap-2 items-center">
              <Loader className="h-4 w-4 text-teal-400 animate-spin" />
              <p>Transcrevendo</p>
            </div>
          )}
          {row.original.status === STATUS.ERROR && (
            <div className="flex gap-2 items-center">
              <CircleX className="h-4 w-4 text-red-600" />
              <p>Erro</p>
            </div>
          )}
          {row.original.status === STATUS.CATEGORIZING && (
            <div className="flex gap-2 items-center">
              <CircleGauge className="h-4 w-4 text-amber-400 animate-spin" />
              <p>Categorizando</p>
            </div>
          )}
          {row.original.status === null && (
            <div className="flex gap-2 items-center">
              <CircleAlert className="h-4 w-4 text-yellow-400" />
              <p>Aguardando</p>
            </div>
          )}
        </div>
      );
    },
  },
  {
    accessorKey: "duration",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Duração" />
    ),
    cell: ({ row }) => {
      const total = row.original.duration ?? 0;

      if (total == null || total === 0) {
        return <p>—</p>;
      }

      const min = Math.floor(total / 60);
      const sec = total % 60;

      const formatted =
        min > 0
          ? `${min} min ${sec.toString().padStart(2, "0")} seg`
          : `${sec} seg`;

      return <p>{formatted}</p>;
    },
  },
  {
    accessorKey: "createdAt",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Uplaod Feito" />
    ),
    cell: ({ row }) => {
      return <p>{formatRelativeTime(row.original.createdAt)}</p>;
    },
  },
  {
    accessorKey: "pinned",
    header: "",
    cell: ({ row }) => {
      return (
        <div className="flex items-center gap-2 pl-10">
          {row.original.pinned ? (
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-500 cursor-pointer" />
          ) : (
            <Star className="h-4 w-4 text-muted-foreground cursor-pointer hover:text-yellow-500" />
          )}
        </div>
      );
    },
    enableSorting: false,
  },
];
