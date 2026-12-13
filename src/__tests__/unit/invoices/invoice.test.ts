import { describe, expect, it } from "vitest";
import { invoicesByTenant } from "@/features/invoices/data";
import {
  getDaysLate,
  getStatus,
  getTotal,
  nextInvoiceId,
  summarize,
} from "@/features/invoices/model/invoice";
import type { Invoice } from "@/features/invoices/model/types";

const invoices = invoicesByTenant.northfold;
const calder = invoices.find(({ id }) => id === "NF-2041") as Invoice;

describe("getTotal", () => {
  it("adds the lines and rounds to cents", () => {
    expect(getTotal(calder.items)).toBe(8640);
    expect(getTotal([{ description: "", quantity: 3, rate: 0.1 }])).toBe(0.3);
    expect(getTotal([])).toBe(0);
  });
});

describe("getStatus", () => {
  it("marks sent invoices as late only after the due date", () => {
    expect(getDaysLate(calder)).toBe(12);
    expect(getStatus(calder)).toBe("late");
    expect(getStatus(calder, new Date(2026, 11, 2, 18))).toBe("sent");
  });

  it("never marks paid invoices or drafts as late", () => {
    expect(getStatus({ ...calder, state: "paid" })).toBe("paid");
    expect(getStatus({ ...calder, state: "draft" })).toBe("draft");
  });
});

describe("summarize", () => {
  it("splits what is open from what is late", () => {
    expect(summarize(invoices)).toEqual({ open: 17380, late: 9600 });
  });
});

describe("nextInvoiceId", () => {
  it("continues after the highest number", () => {
    expect(nextInvoiceId("NF", invoices)).toBe("NF-2048");
    expect(nextInvoiceId("LS", [])).toBe("LS-2001");
  });
});
