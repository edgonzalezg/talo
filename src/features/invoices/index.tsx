"use client";

import { PlusIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { toast } from "sonner";
import { formatMoney } from "@/shared/lib/format";
import { useTenant } from "@/shared/tenancy/tenant-context";
import { Button } from "@/shared/ui/button";
import { Dialog } from "@/shared/ui/dialog";
import { EmptyState } from "@/shared/ui/empty-state";
import { Select } from "@/shared/ui/select";
import { Sheet, SheetBar } from "@/shared/ui/sheet";
import { SplitView } from "@/shared/ui/split-view";
import { InvoiceDetail } from "./components/invoice-detail";
import { InvoiceEditor } from "./components/invoice-editor";
import { InvoiceList } from "./components/invoice-list";
import { getStatus, nextInvoiceId, summarize } from "./model/invoice";
import { useInvoices } from "./model/store";
import type { Invoice, InvoiceStatus } from "./model/types";

const filters = [
  { value: "all", label: "All invoices" },
  { value: "late", label: "Late" },
  { value: "sent", label: "Sent" },
  { value: "paid", label: "Paid" },
  { value: "draft", label: "Drafts" },
] as const satisfies readonly { value: InvoiceStatus | "all"; label: string }[];

type Filter = (typeof filters)[number]["value"];

const blankInvoice: Omit<Invoice, "id" | "state"> = {
  customer: "",
  email: "",
  issued: "2026-12-14",
  due: "2027-01-13",
  items: [{ description: "", quantity: 1, rate: 0 }],
  notes: "",
};

/** Invoices as a list beside the open document. */
export function Invoices() {
  const { invoicePrefix } = useTenant();
  const { invoices, save } = useInvoices();
  const [filter, setFilter] = useState<Filter>("all");
  // Opens on the invoice that needs work: the one that is late.
  const [selectedId, setSelectedId] = useState(
    () => invoices.findLast((invoice) => getStatus(invoice) === "late")?.id,
  );
  const [showDetail, setShowDetail] = useState(false);
  const [editing, setEditing] = useState<"new" | "selected" | null>(null);

  const visible = invoices.filter(
    (invoice) => filter === "all" || getStatus(invoice) === filter,
  );
  const selected = visible.find(({ id }) => id === selectedId) ?? visible[0];
  const { open, late } = summarize(invoices);
  const edited = editing === "selected" ? selected : undefined;

  const select = (id: string) => {
    setSelectedId(id);
    setShowDetail(true);
  };

  return (
    <Sheet>
      <SheetBar
        title={`${formatMoney(open)} open`}
        meta={`${formatMoney(late)} of it is late`}
      >
        <Select
          label="Filter by status"
          options={filters}
          value={filter}
          onValueChange={setFilter}
          className="w-36"
        />
        <Button variant="primary" onClick={() => setEditing("new")}>
          <PlusIcon size={16} aria-hidden />
          New invoice
        </Button>
      </SheetBar>
      {selected ? (
        <SplitView
          showDetail={showDetail}
          list={
            <InvoiceList
              invoices={visible}
              selectedId={selected.id}
              onSelect={select}
            />
          }
          detail={
            <InvoiceDetail
              invoice={selected}
              onEdit={() => setEditing("selected")}
              onBack={() => setShowDetail(false)}
            />
          }
        />
      ) : (
        <EmptyState
          title="No invoices here"
          description="Nothing has this status right now."
          action={
            <Button onClick={() => setFilter("all")}>Show all invoices</Button>
          }
        />
      )}
      <Dialog
        open={editing !== null}
        onOpenChange={(isOpen) => !isOpen && setEditing(null)}
        title={edited ? `Edit ${edited.id}` : "New invoice"}
        className="max-w-2xl"
      >
        <InvoiceEditor
          defaultValues={edited ?? blankInvoice}
          submitLabel={edited ? "Save changes" : "Save draft"}
          onSubmit={(values) => {
            const id = edited?.id ?? nextInvoiceId(invoicePrefix, invoices);
            save({ ...values, id, state: edited?.state ?? "draft" });
            if (!edited) setFilter("all");
            select(id);
            setEditing(null);
            toast(`${id} saved`);
          }}
        />
      </Dialog>
    </Sheet>
  );
}
