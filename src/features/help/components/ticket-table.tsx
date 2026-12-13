"use client";

import { toast } from "sonner";
import { getPerson } from "@/shared/lib/people";
import { Button } from "@/shared/ui/button";
import { DataTable, type DataTableColumn } from "@/shared/ui/data-table";
import { EmptyState } from "@/shared/ui/empty-state";
import { MenuItem } from "@/shared/ui/menu";
import { Status, type StatusTone } from "@/shared/ui/status";
import { useHelp } from "../model/store";
import type { SupportTicket, TicketStatus } from "../model/types";

const tones: Record<TicketStatus, StatusTone> = {
  open: "accent",
  waiting: "warning",
  resolved: "success",
};

/** Returns a function that resolves or reopens a ticket, with Undo. */
function useToggleTicket() {
  const setStatus = useHelp((state) => state.setStatus);
  return ({ id, number, status }: SupportTicket) => {
    const reopen = status === "resolved";
    setStatus(id, reopen ? "open" : "resolved");
    toast(`${number} ${reopen ? "opened again" : "resolved"}`, {
      action: { label: "Undo", onClick: () => setStatus(id, status) },
    });
  };
}

/** Button that resolves a ticket, or opens it again. */
function TicketAction({ ticket }: { ticket: SupportTicket }) {
  const toggle = useToggleTicket();
  const label = ticket.status === "resolved" ? "Reopen" : "Resolve";
  return (
    <Button
      size="sm"
      aria-label={`${label} ${ticket.number}`}
      onClick={() => toggle(ticket)}
    >
      {label}
    </Button>
  );
}

const columns: DataTableColumn<SupportTicket>[] = [
  {
    accessorKey: "subject",
    header: "Subject",
    sortFn: "text",
    cell: ({ row }) => (
      <span className="font-medium text-ink">{row.original.subject}</span>
    ),
  },
  { accessorKey: "number", header: "Ticket", sortFn: "text" },
  {
    id: "requester",
    accessorFn: ({ requester }) => getPerson(requester).name,
    header: "Asked by",
    sortFn: "text",
  },
  {
    accessorKey: "priority",
    header: "Priority",
    sortFn: "text",
    cell: ({ row }) => (
      <span className="capitalize">{row.original.priority}</span>
    ),
  },
  {
    accessorKey: "status",
    header: "State",
    sortFn: "text",
    cell: ({ row }) => (
      <Status tone={tones[row.original.status]} className="capitalize">
        {row.original.status}
      </Status>
    ),
  },
  {
    id: "action",
    header: () => <span className="sr-only">Action</span>,
    enableSorting: false,
    cell: ({ row }) => <TicketAction ticket={row.original} />,
  },
];

/** Support tickets with their state. */
export function TicketTable({ tickets }: { tickets: SupportTicket[] }) {
  const toggle = useToggleTicket();

  return (
    <DataTable
      caption="Support tickets"
      columns={columns}
      data={tickets}
      getRowId={({ id }) => id}
      numeric={["action"]}
      secondary={["requester", "priority", "status"]}
      rowMenu={(ticket) => (
        <MenuItem onClick={() => toggle(ticket)}>
          {ticket.status === "resolved" ? "Reopen" : "Resolve"}
        </MenuItem>
      )}
      empty={
        <EmptyState
          title="No tickets found"
          description="Try another word or open a ticket."
        />
      }
    />
  );
}
