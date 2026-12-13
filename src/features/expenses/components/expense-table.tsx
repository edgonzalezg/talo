"use client";

import { toast } from "sonner";
import { formatDate, formatMoney } from "@/shared/lib/format";
import { getPerson } from "@/shared/lib/people";
import { useTenant } from "@/shared/tenancy/tenant-context";
import { canManage } from "@/shared/tenancy/tenants";
import { Button } from "@/shared/ui/button";
import { DataTable, type DataTableColumn } from "@/shared/ui/data-table";
import { EmptyState } from "@/shared/ui/empty-state";
import { MenuItem } from "@/shared/ui/menu";
import { Status, type StatusTone } from "@/shared/ui/status";
import { useExpenses } from "../model/store";
import {
  categories,
  type Expense,
  type ExpenseState,
  states,
} from "../model/types";

const tones: Record<ExpenseState, StatusTone> = {
  waiting: "warning",
  approved: "success",
  declined: "danger",
};

/** Returns a function that decides on an expense and offers to undo it. */
function useDecide() {
  const setState = useExpenses((state) => state.setState);
  return ({ id, what, state }: Expense, next: ExpenseState) => {
    setState(id, next);
    toast(`${what} ${next}`, {
      action: { label: "Undo", onClick: () => setState(id, state) },
    });
  };
}

/** State of an expense, or the two answers while it waits for one. */
function Decision({ expense }: { expense: Expense }) {
  const { role } = useTenant();
  const decide = useDecide();

  if (expense.state !== "waiting" || !canManage(role)) {
    return (
      <Status tone={tones[expense.state]}>
        {states.find(({ value }) => value === expense.state)?.label}
      </Status>
    );
  }
  return (
    <span className="inline-flex gap-2">
      <Button
        size="sm"
        variant="ghost"
        aria-label={`Decline ${expense.what}`}
        onClick={() => decide(expense, "declined")}
      >
        Decline
      </Button>
      <Button
        size="sm"
        aria-label={`Approve ${expense.what}`}
        onClick={() => decide(expense, "approved")}
      >
        Approve
      </Button>
    </span>
  );
}

const columns: DataTableColumn<Expense>[] = [
  {
    accessorKey: "what",
    header: "What for",
    sortFn: "text",
    cell: ({ row }) => (
      <span className="font-medium text-ink">{row.original.what}</span>
    ),
  },
  {
    id: "person",
    accessorFn: ({ person }) => getPerson(person).name,
    header: "Paid by",
    sortFn: "text",
  },
  {
    id: "category",
    accessorFn: ({ category }) =>
      categories.find(({ value }) => value === category)?.label,
    header: "Category",
    sortFn: "text",
  },
  {
    accessorKey: "date",
    header: "Date",
    sortFn: "text",
    cell: ({ row }) => formatDate(row.original.date),
  },
  {
    accessorKey: "amount",
    header: "Amount",
    sortFn: "basic",
    cell: ({ row }) => formatMoney(row.original.amount),
  },
  {
    accessorKey: "state",
    header: "State",
    sortFn: "text",
    cell: ({ row }) => <Decision expense={row.original} />,
  },
];

/** Expenses with the answer each one got. */
export function ExpenseTable({ expenses }: { expenses: Expense[] }) {
  const { role } = useTenant();
  const decide = useDecide();

  return (
    <DataTable
      caption="Expenses"
      columns={columns}
      data={expenses}
      getRowId={({ id }) => id}
      numeric={["amount", "state"]}
      secondary={["person", "category", "date"]}
      rowMenu={
        canManage(role)
          ? (expense) =>
              states.map(({ value, label }) => (
                <MenuItem
                  key={value}
                  disabled={value === expense.state}
                  onClick={() => decide(expense, value)}
                >
                  Set to {label.toLowerCase()}
                </MenuItem>
              ))
          : undefined
      }
      empty={
        <EmptyState
          title="No expenses here"
          description="Nothing has this state right now."
        />
      }
    />
  );
}
