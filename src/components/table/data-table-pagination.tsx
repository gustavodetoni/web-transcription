import { useNavigate, useSearch } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";

interface DataTablePaginationProps {
  totalPages: number;
}

export function DataTablePagination({ totalPages }: DataTablePaginationProps) {
  const navigate = useNavigate();
  const search = useSearch({ strict: false });

  const currentPage = Number(search.page) || 1;
  const hasNextPage = currentPage < totalPages;
  const hasPreviousPage = currentPage > 1;

  const updatePage = (newPage: number) => {
    navigate({
      to: ".",
      search: (prev) => ({
        ...prev,
        page: newPage,
      }),
    });
  };

  const handleNext = () => {
    if (hasNextPage) {
      updatePage(currentPage + 1);
    }
  };

  const handlePrevious = () => {
    if (hasPreviousPage) {
      updatePage(currentPage - 1);
    }
  };

  const getVisiblePages = () => {
    const visible: (number | string)[] = [];

    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    visible.push(1);

    if (currentPage > 3) {
      visible.push(2);
      visible.push(3);
    }

    const start = Math.max(4, currentPage - 1);
    const end = Math.min(totalPages - 3, currentPage + 1);

    for (let i = start; i <= end; i++) {
      visible.push(i);
    }

    if (currentPage < totalPages - 2) {
      visible.push("...");
    }

    visible.push(totalPages);

    return visible;
  };

  const pages = getVisiblePages();

  return (
    <div className="flex items-center justify-center py-4 bg-sidebar-accent rounded-b-md border-t">
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="sm"
          disabled={!hasPreviousPage}
          onClick={handlePrevious}
          className="h-9 px-3 text-sm text-muted-foreground hover:bg-muted-foreground bg-muted"
        >
          <ChevronLeft className="w-4 h-4" />
          Voltar
        </Button>

        {pages.map((p, index) =>
          p === "..." ? (
            <div
              key={`ellipsis-${index}`}
              className="flex items-center justify-center w-9 h-9 text-muted-foreground select-none"
            >
              ...
            </div>
          ) : (
            <Button
              key={p}
              variant="ghost"
              size="sm"
              onClick={() => updatePage(p as number)}
              className={`w-9 h-9 rounded-md text-sm transition-colors ${
                currentPage === p
                  ? "bg-[#5D4100] text-[#FFF3C6] hover:bg-[#5D4100]"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {p}
            </Button>
          ),
        )}

        <Button
          variant="ghost"
          size="sm"
          disabled={!hasNextPage}
          onClick={handleNext}
          className="h-9 px-3 text-sm text-muted-foreground hover:bg-muted-foreground bg-muted"
        >
          Próximo
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
