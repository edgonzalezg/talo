export interface InvoiceItem {
  description: string;
  quantity: number;
  /** Dollars per unit. */
  rate: number;
}

export interface Invoice {
  /** Public number, such as `TL-2041`. */
  id: string;
  customer: string;
  email: string;
  /** ISO dates. */
  issued: string;
  due: string;
  /** Stored step; being late is worked out from the due date. */
  state: "draft" | "sent" | "paid";
  items: InvoiceItem[];
  notes: string;
}

export type InvoiceStatus = Invoice["state"] | "late";
