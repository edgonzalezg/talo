"use client";

import { DownloadSimpleIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { toast } from "sonner";
import { downloadBlob } from "@/shared/lib/download";
import { useTenant } from "@/shared/tenancy/tenant-context";
import { Button } from "@/shared/ui/button";
import { BackButton } from "@/shared/ui/split-view";
import { useInvoices } from "../model/store";
import type { Invoice } from "../model/types";
import { InvoicePaper } from "./invoice-paper";

interface InvoiceDetailProps {
  invoice: Invoice;
  onEdit: () => void;
  /** Returns to the list on small screens. */
  onBack: () => void;
}

/** Open invoice with the actions that fit its current step. */
export function InvoiceDetail({ invoice, onEdit, onBack }: InvoiceDetailProps) {
  const sender = useTenant();
  const setState = useInvoices((state) => state.setState);
  const [preparing, setPreparing] = useState(false);

  const changeState = (next: Invoice["state"], message: string) => {
    const previous = invoice.state;
    setState(invoice.id, next);
    toast(message, {
      action: {
        label: "Undo",
        onClick: () => setState(invoice.id, previous),
      },
    });
  };

  const downloadPdf = async () => {
    // Keeps the PDF library out of the server bundle.
    if (typeof window === "undefined") return;
    setPreparing(true);
    try {
      const { renderInvoicePdf } = await import("../pdf/invoice-pdf");
      const file = await renderInvoicePdf({ invoice, sender });
      downloadBlob(file, `${invoice.id}.pdf`);
    } catch {
      toast.error("The PDF could not be created. Try again.");
    }
    setPreparing(false);
  };

  return (
    <div className="flex min-w-0 flex-col bg-sunken">
      <div className="flex flex-wrap items-center gap-2 border-b border-line bg-surface px-5 py-3">
        <BackButton onClick={onBack}>All invoices</BackButton>
        <div className="ms-auto flex flex-wrap gap-2">
          <Button onClick={downloadPdf} disabled={preparing}>
            <DownloadSimpleIcon size={16} aria-hidden />
            {preparing ? "Preparing PDF" : "Download PDF"}
          </Button>
          {invoice.state !== "paid" && <Button onClick={onEdit}>Edit</Button>}
          {invoice.state === "draft" && (
            <Button
              variant="primary"
              onClick={() => changeState("sent", `${invoice.id} marked as sent`)}
            >
              Mark as sent
            </Button>
          )}
          {invoice.state === "sent" && (
            <Button
              variant="primary"
              onClick={() => changeState("paid", `${invoice.id} marked as paid`)}
            >
              Mark as paid
            </Button>
          )}
        </div>
      </div>
      <div className="flex-1 p-4 sm:p-8">
        <InvoicePaper invoice={invoice} />
      </div>
    </div>
  );
}
