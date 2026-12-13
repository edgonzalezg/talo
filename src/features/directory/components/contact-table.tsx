"use client";

import { Avatar } from "@/shared/ui/avatar";
import { DataTable, type DataTableColumn } from "@/shared/ui/data-table";
import { EmptyState } from "@/shared/ui/empty-state";
import type { ContactRow } from "../model/filter";

const columns: DataTableColumn<ContactRow>[] = [
  {
    accessorKey: "name",
    header: "Person",
    sortFn: "text",
    cell: ({ row }) => (
      <span className="flex items-center gap-3">
        <Avatar name={row.original.name} decorative />
        <button type="button" className="font-medium text-ink">
          {row.original.name}
        </button>
      </span>
    ),
  },
  { accessorKey: "role", header: "Role", sortFn: "text" },
  {
    id: "company",
    accessorFn: ({ customer }) => customer.name,
    header: "Company",
    sortFn: "text",
  },
  { accessorKey: "email", header: "Email", sortFn: "text" },
  { accessorKey: "phone", header: "Phone", enableSorting: false },
];

interface ContactTableProps {
  contacts: ContactRow[];
  /** Opens the company of the person. */
  onOpen: (contact: ContactRow) => void;
}

/** People of every company with how to reach them. */
export function ContactTable({ contacts, onOpen }: ContactTableProps) {
  return (
    <DataTable
      caption="Contacts"
      columns={columns}
      data={contacts}
      getRowId={({ id }) => id}
      secondary={["role", "email", "phone"]}
      initialSorting={[{ id: "name", desc: false }]}
      onRowClick={onOpen}
      empty={
        <EmptyState
          title="No one matches"
          description="Try another name, role or company."
        />
      }
    />
  );
}
