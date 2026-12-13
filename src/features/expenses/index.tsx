"use client";

import { PlusIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { toast } from "sonner";
import { formatMoney } from "@/shared/lib/format";
import { currentPerson } from "@/shared/lib/people";
import { Button } from "@/shared/ui/button";
import { Dialog } from "@/shared/ui/dialog";
import { Segmented } from "@/shared/ui/segmented";
import { Sheet, SheetBar } from "@/shared/ui/sheet";
import { ExpenseForm } from "./components/expense-form";
import { ExpenseTable } from "./components/expense-table";
import { sumExpenses, useExpenses } from "./model/store";
import { type ExpenseState, states } from "./model/types";

const filters = [{ value: "all", label: "All" }, ...states] as const;

/** Expenses with their approval and a form to add one. */
export function Expenses() {
  const { expenses, add } = useExpenses();
  const [filter, setFilter] = useState<ExpenseState | "all">("all");
  const [adding, setAdding] = useState(false);

  return (
    <Sheet>
      <SheetBar
        title={`${formatMoney(sumExpenses(expenses, "waiting"))} waiting`}
        meta={`${formatMoney(sumExpenses(expenses, "approved"))} approved`}
      >
        <Segmented
          label="State"
          value={filter}
          onValueChange={setFilter}
          options={filters}
        />
        <Button variant="primary" onClick={() => setAdding(true)}>
          <PlusIcon size={16} aria-hidden />
          New expense
        </Button>
      </SheetBar>
      <ExpenseTable
        expenses={expenses.filter(
          ({ state }) => filter === "all" || state === filter,
        )}
      />
      <Dialog open={adding} onOpenChange={setAdding} title="New expense">
        <ExpenseForm
          onCancel={() => setAdding(false)}
          onSubmit={(values) => {
            add({
              ...values,
              id: crypto.randomUUID(),
              person: currentPerson.id,
              state: "waiting",
            });
            setFilter("all");
            setAdding(false);
            toast(`${values.what} sent for approval`);
          }}
        />
      </Dialog>
    </Sheet>
  );
}
