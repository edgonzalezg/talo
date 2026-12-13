"use client";

import { CaretDownIcon, CaretUpIcon } from "@phosphor-icons/react";
import {
  type ColumnDef,
  createSortedRowModel,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_basic,
  sortFn_datetime,
  sortFn_text,
  type SortingState,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import { type ReactNode, useState } from "react";
import { cn } from "@/shared/lib/cn";
import { ContextMenu } from "../menu";
import { ScrollArea } from "../scroll-area";

export const dataTableFeatures = tableFeatures({
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns: {
    alphanumeric: sortFn_alphanumeric,
    basic: sortFn_basic,
    datetime: sortFn_datetime,
    text: sortFn_text,
  },
});

export type DataTableColumn<Row extends object> = ColumnDef<
  typeof dataTableFeatures,
  Row
>;

interface DataTableProps<Row extends object> {
  /** Describes the table to assistive technology. */
  caption: string;
  columns: DataTableColumn<Row>[];
  data: Row[];
  getRowId: (row: Row) => string;
  /** Column ids aligned to the end, such as amounts. */
  numeric?: readonly string[];
  /** Column ids hidden on narrow containers. */
  secondary?: readonly string[];
  initialSorting?: SortingState;
  onRowClick?: (row: Row) => void;
  /** Menu items of a row, opened with a right click or a long press. */
  rowMenu?: (row: Row) => ReactNode;
  /** Column ids the person chose not to see. */
  hidden?: readonly string[];
  empty?: ReactNode;
}

const ariaSort = { asc: "ascending", desc: "descending" } as const;

/** Sortable table with a sticky header that scrolls inside its own region. */
export function DataTable<Row extends object>({
  caption,
  columns,
  data,
  getRowId,
  numeric = [],
  secondary = [],
  initialSorting = [],
  onRowClick,
  rowMenu,
  hidden = [],
  empty,
}: DataTableProps<Row>) {
  const [sorting, setSorting] = useState<SortingState>(initialSorting);
  const table = useTable({
    features: dataTableFeatures,
    columns,
    data,
    getRowId,
    state: { sorting },
    onSortingChange: setSorting,
  });
  const { rows } = table.getRowModel();

  if (rows.length === 0 && empty) return empty;

  const cellClass = (columnId: string) =>
    cn(
      "px-3 first:ps-5 last:pe-5",
      numeric.includes(columnId) ? "text-end tabular-nums" : "text-start",
      secondary.includes(columnId) && "hidden @2xl:table-cell",
      hidden.includes(columnId) && "hidden @2xl:hidden",
    );

  const renderRow = (row: (typeof rows)[number]) => (
    <tr
      key={row.id}
      onClick={onRowClick && (() => onRowClick(row.original))}
      className={cn(
        "border-b border-line-faint transition-colors duration-150 last:border-b-0 hover:bg-sunken data-popup-open:bg-sunken",
        onRowClick && "cursor-pointer",
      )}
    >
      {row.getAllCells().map((cell) => (
        <td
          key={cell.id}
          className={cn(
            cellClass(cell.column.id),
            "h-row whitespace-nowrap text-ink-muted",
          )}
        >
          <table.FlexRender cell={cell} />
        </td>
      ))}
    </tr>
  );

  return (
    <ScrollArea
      role="region"
      aria-label={caption}
      tabIndex={0}
      className="@container -outline-offset-2"
    >
      <table className="w-full border-collapse text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          {table.getHeaderGroups().map((group) => (
            <tr key={group.id} className="border-b border-line">
              {group.headers.map((header) => {
                const sorted = header.column.getIsSorted();
                const SortIcon = sorted === "desc" ? CaretDownIcon : CaretUpIcon;
                const content = <table.FlexRender header={header} />;
                return (
                  <th
                    key={header.id}
                    scope="col"
                    aria-sort={sorted ? ariaSort[sorted] : undefined}
                    className={cn(
                      cellClass(header.column.id),
                      "h-10 text-xs font-medium whitespace-nowrap text-ink-subtle",
                    )}
                  >
                    {header.column.getCanSort() ? (
                      <button
                        type="button"
                        onClick={header.column.getToggleSortingHandler()}
                        className={cn(
                          "group inline-flex items-center gap-1 hover:text-ink",
                          numeric.includes(header.column.id) && "flex-row-reverse",
                        )}
                      >
                        {content}
                        <SortIcon
                          size={10}
                          weight="bold"
                          aria-hidden
                          className={cn(
                            !sorted && "opacity-0 group-hover:opacity-60",
                          )}
                        />
                      </button>
                    ) : (
                      content
                    )}
                  </th>
                );
              })}
            </tr>
          ))}
        </thead>
        <tbody className="stagger">
          {rows.map((row) =>
            rowMenu ? (
              <ContextMenu key={row.id} trigger={renderRow(row)}>
                {rowMenu(row.original)}
              </ContextMenu>
            ) : (
              renderRow(row)
            ),
          )}
        </tbody>
      </table>
    </ScrollArea>
  );
}
