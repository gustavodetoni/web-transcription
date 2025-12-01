import type {
  ColumnDef,
  ColumnFiltersState,
  PaginationState,
  SortingState,
} from "@tanstack/react-table";
import {
  flexRender,
  getCoreRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  useReactTable,
} from "@tanstack/react-table";
import * as React from "react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  Toolbar?: React.ComponentType<{
    table: ReturnType<typeof useReactTable<TData>>;
  }>;
  className?: string;
  toolbarProps?: Record<string, unknown>;
  filters?: ColumnFiltersState;
  handleRowSelectionChange?: (
    updater: (prev: Record<string, boolean>) => Record<string, boolean>,
  ) => void;
  onSortingChange?: (sorting: SortingState) => void;
  initialSorting?: SortingState;
}

export function DataTable<TData, TValue>({
  data,
  columns,
  Toolbar,
  className,
  toolbarProps,
  filters,
  handleRowSelectionChange,
  onSortingChange,
  initialSorting = [],
}: DataTableProps<TData & { id?: string }, TValue>) {
  const [rowSelection, setRowSelection] = React.useState<
    Record<string, boolean>
  >({});

  const [pagination, setPagination] = React.useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([
    ...(filters || []),
  ]);

  const [sorting, setSorting] = React.useState<SortingState>(initialSorting);
  const [columnPinning, setColumnPinning] = React.useState({});

  const table = useReactTable({
    data,
    columns,
    manualPagination: true,
    state: {
      pagination,
      sorting,
      rowSelection,
      columnFilters,
      columnPinning,
    },
    enableRowSelection: true,
    onRowSelectionChange: (updaterOrValue) => {
      const nextState =
        typeof updaterOrValue === "function"
          ? updaterOrValue(rowSelection)
          : updaterOrValue;

      setRowSelection(nextState);
      handleRowSelectionChange?.(() => nextState);
    },
    onSortingChange: (updaterOrValue) => {
      const nextState =
        typeof updaterOrValue === "function"
          ? updaterOrValue(sorting)
          : updaterOrValue;

      setSorting(nextState);
      onSortingChange?.(nextState);
    },
    onColumnFiltersChange: setColumnFilters,
    onColumnPinningChange: setColumnPinning,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    getPaginationRowModel: getPaginationRowModel(),
    onPaginationChange: setPagination,
    getRowId: (row) => row.id || "",
  });

  return (
    <div>
      {Toolbar && <Toolbar table={table} {...toolbarProps} />}
      <div className={className}>
        <Table className="min-w-full border border-muted text-sm">
          <TableHeader className="border-b border-muted">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="border-b border-muted">
                {headerGroup.headers.map((header, index) => {
                  return (
                    <TableHead
                      key={`${header.id}-${index}`}
                      colSpan={header.colSpan}
                      className="py-1 border-muted border-r last:border-r-0"
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell, index) => (
                    <TableCell
                      key={`${cell.id}-${index}`}
                      className="border-r border-muted last:border-r-0 p-2"
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center text-muted-foreground"
                >
                  Nenhum resultado encontrado.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
