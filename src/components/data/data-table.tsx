"use client";

import * as React from "react";
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "../../lib/utils";
import { EmptyState } from "../ui/empty-state";
import { Skeleton } from "../ui/skeleton";

export type Align = "left" | "right" | "center";
export type HideBelow = "sm" | "md" | "lg" | "xl";

export type DataTableColumn<T> = {
  key: string;
  header: React.ReactNode;
  render?: (row: T) => React.ReactNode;
  sortValue?: (row: T) => number | string | null | undefined;
  /** Sorting is opt-in so render-only columns never get a fake sort control. */
  sortable?: boolean;
  align?: Align;
  width?: string;
  hideBelow?: HideBelow;
  className?: string;
};

export type DataTableProps<T> = {
  data: T[];
  columns: DataTableColumn<T>[];
  rowKey: (row: T) => string | number;
  pageSize?: number;
  selectable?: boolean;
  selected?: Array<string | number>;
  onSelectionChange?: (keys: Array<string | number>) => void;
  loading?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyAction?: React.ReactNode;
  caption?: string;
  dense?: boolean;
  className?: string;
};

const HIDE: Record<HideBelow, string> = {
  sm: "hidden sm:table-cell",
  md: "hidden md:table-cell",
  lg: "hidden lg:table-cell",
  xl: "hidden xl:table-cell",
};

const ALIGN: Record<Align, string> = {
  left: "text-left",
  right: "text-right",
  center: "text-center",
};

type SortState = { key: string; direction: "asc" | "desc" } | null;

export function DataTable<T>({
  data,
  columns,
  rowKey,
  pageSize = 10,
  selectable = false,
  selected,
  onSelectionChange,
  loading = false,
  emptyTitle = "Aucune donnée",
  emptyDescription,
  emptyAction,
  caption,
  dense = false,
  className,
}: DataTableProps<T>) {
  const [sort, setSort] = React.useState<SortState>(null);
  const [page, setPage] = React.useState(0);
  const [internalSelected, setInternalSelected] = React.useState<Array<string | number>>([]);

  const selectedKeys = selected ?? internalSelected;

  const sorted = React.useMemo(() => {
    if (!sort) return data;
    const column = columns.find((c) => c.key === sort.key);
    if (!column) return data;
    const accessor =
      column.sortValue ??
      ((row: T) => (row as Record<string, unknown>)[column.key] as number | string | null | undefined);
    return [...data].sort((a, b) => {
      const av = accessor(a);
      const bv = accessor(b);
      if (av == null && bv == null) return 0;
      if (av == null) return 1;
      if (bv == null) return -1;
      if (typeof av === "number" && typeof bv === "number") {
        return sort.direction === "asc" ? av - bv : bv - av;
      }
      return sort.direction === "asc"
        ? String(av).localeCompare(String(bv), "fr")
        : String(bv).localeCompare(String(av), "fr");
    });
  }, [data, columns, sort]);

  const safeSize = pageSize <= 0 ? Math.max(sorted.length, 1) : pageSize;
  const pageCount = Math.max(1, Math.ceil(sorted.length / safeSize));
  const safePage = Math.min(page, pageCount - 1);
  const rows = pageSize <= 0 ? sorted : sorted.slice(safePage * safeSize, safePage * safeSize + safeSize);
  const keys = rows.map(rowKey);

  const allSelected = keys.length > 0 && keys.every((key) => selectedKeys.includes(key));
  const someSelected = keys.some((key) => selectedKeys.includes(key));

  function commitSelection(next: Array<string | number>) {
    if (selected === undefined) setInternalSelected(next);
    onSelectionChange?.(next);
  }

  function toggleAll() {
    commitSelection(allSelected ? [] : keys);
  }

  function toggleOne(key: string | number) {
    const current = selectedKeys;
    commitSelection(current.includes(key) ? current.filter((k) => k !== key) : [...current, key]);
  }

  function toggleSort(key: string) {
    setSort((prev) =>
      prev?.key === key
        ? { key, direction: prev.direction === "asc" ? "desc" : "asc" }
        : { key, direction: "asc" }
    );
  }

  React.useEffect(() => {
    setPage(0);
  }, [data.length, pageSize]);

  const padding = dense ? "px-3 py-2" : "px-4 py-3";

  return (
    <div className={cn("w-full", className)}>
      <div className="overflow-x-auto rounded-xl border border-border bg-card shadow-xs">
        <table className="w-full border-collapse text-sm">
          {caption && <caption className="sr-only">{caption}</caption>}
          <thead>
            <tr className="border-b border-border bg-muted/50">
              {selectable && (
                <th scope="col" className={cn("w-10", padding)}>
                  <input
                    type="checkbox"
                    aria-label="Tout sélectionner"
                    checked={allSelected}
                    ref={(el) => {
                      if (el) el.indeterminate = someSelected && !allSelected;
                    }}
                    onChange={toggleAll}
                    className="size-4 accent-accent"
                  />
                </th>
              )}
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  aria-sort={
                    sort?.key === column.key
                      ? sort.direction === "asc"
                        ? "ascending"
                        : "descending"
                      : undefined
                  }
                  style={{ width: column.width }}
                  className={cn(
                    "text-left text-xs font-medium text-muted-foreground",
                    padding,
                    column.hideBelow ? HIDE[column.hideBelow] : undefined,
                    column.className
                  )}
                >
                  {column.sortable ? (
                    <button
                      type="button"
                      onClick={() => toggleSort(column.key)}
                      className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
                    >
                      {column.header}
                      {sort?.key === column.key ? (
                        sort.direction === "asc" ? (
                          <ArrowUp className="size-3.5" aria-hidden />
                        ) : (
                          <ArrowDown className="size-3.5" aria-hidden />
                        )
                      ) : (
                        <ArrowUpDown className="size-3.5 opacity-40" aria-hidden />
                      )}
                    </button>
                  ) : (
                    column.header
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              [...Array(5)].map((_, index) => (
                <tr key={`skeleton-${index}`} className="border-b border-border last:border-0">
                  {selectable && (
                    <td className={padding}>
                      <Skeleton className="size-4" />
                    </td>
                  )}
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className={cn(
                        padding,
                        column.hideBelow ? HIDE[column.hideBelow] : undefined,
                        ALIGN[column.align ?? "left"]
                      )}
                    >
                      <Skeleton className="h-4 w-full max-w-32" />
                    </td>
                  ))}
                </tr>
              ))
            ) : rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length + (selectable ? 1 : 0)} className="p-6">
                  <EmptyState title={emptyTitle} description={emptyDescription} action={emptyAction} />
                </td>
              </tr>
            ) : (
              rows.map((row) => {
                const key = rowKey(row);
                const isSelected = selectedKeys.includes(key);
                return (
                  <tr
                    key={String(key)}
                    data-state={isSelected ? "selected" : undefined}
                    className={cn(
                      "border-b border-border transition-colors last:border-0 hover:bg-muted/40",
                      isSelected && "bg-accent-soft/50"
                    )}
                  >
                    {selectable && (
                      <td className={padding}>
                        <input
                          type="checkbox"
                          aria-label={`Sélectionner la ligne ${String(key)}`}
                          checked={isSelected}
                          onChange={() => toggleOne(key)}
                          className="size-4 accent-accent"
                        />
                      </td>
                    )}
                    {columns.map((column) => (
                      <td
                        key={column.key}
                        className={cn(
                          padding,
                          column.hideBelow ? HIDE[column.hideBelow] : undefined,
                          ALIGN[column.align ?? "left"],
                          dense && "text-xs",
                          column.className
                        )}
                      >
                        {column.render
                          ? column.render(row)
                          : String((row as Record<string, unknown>)[column.key] ?? "—")}
                      </td>
                    ))}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {pageSize > 0 && sorted.length > pageSize && (
        <div className="mt-3 flex flex-col items-center justify-between gap-2 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            {sorted.length === 0 ? "0" : safePage * safeSize + 1}–
            {Math.min(sorted.length, (safePage + 1) * safeSize)} sur {sorted.length}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              disabled={safePage === 0}
              className="inline-flex size-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-muted disabled:opacity-40"
              aria-label="Page précédente"
            >
              <ChevronLeft className="size-4" aria-hidden />
            </button>
            <span className="text-xs text-muted-foreground">
              Page {safePage + 1} / {pageCount}
            </span>
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(pageCount - 1, p + 1))}
              disabled={safePage === pageCount - 1}
              className="inline-flex size-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-muted disabled:opacity-40"
              aria-label="Page suivante"
            >
              <ChevronRight className="size-4" aria-hidden />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
