import type { TenantId } from "@/shared/tenancy/tenants";
import type { Invoice } from "../model/types";

const northfold: Invoice[] = [
  {
    id: "NF-2047",
    customer: "Osprey Dental Group",
    email: "accounts@osprey.example",
    issued: "2026-12-14",
    due: "2027-01-13",
    state: "draft",
    items: [{ description: "Company plan, yearly", quantity: 1, rate: 2800 }],
    notes: "",
  },
  {
    id: "NF-2046",
    customer: "Harbour & Pine",
    email: "finance@harbourpine.example",
    issued: "2026-12-10",
    due: "2027-01-09",
    state: "sent",
    items: [
      { description: "Team plan renewal, 12 seats", quantity: 12, rate: 300 },
      { description: "Onboarding session", quantity: 2, rate: 300 },
    ],
    notes: "Renewal call on December 14.",
  },
  {
    id: "NF-2045",
    customer: "Lumen Studio",
    email: "billing@lumen.example",
    issued: "2026-12-07",
    due: "2027-01-06",
    state: "paid",
    items: [{ description: "Team plan, yearly", quantity: 1, rate: 960 }],
    notes: "",
  },
  {
    id: "NF-2044",
    customer: "Brightwater Schools",
    email: "office@brightwater.example",
    issued: "2026-12-02",
    due: "2027-01-01",
    state: "sent",
    items: [
      { description: "Company plan, yearly", quantity: 1, rate: 2800 },
      { description: "Data import, per hour", quantity: 6.5, rate: 120 },
    ],
    notes: "Purchase order BW-118.",
  },
  {
    id: "NF-2043",
    customer: "Fenwick Labs",
    email: "ap@fenwick.example",
    issued: "2026-11-24",
    due: "2026-12-24",
    state: "paid",
    items: [{ description: "API access, per month", quantity: 3, rate: 450 }],
    notes: "",
  },
  {
    id: "NF-2042",
    customer: "Marlow & Finch",
    email: "hello@marlowfinch.example",
    issued: "2026-11-11",
    due: "2026-12-11",
    state: "sent",
    items: [{ description: "Team plan, yearly", quantity: 1, rate: 960 }],
    notes: "",
  },
  {
    id: "NF-2041",
    customer: "Calder Freight",
    email: "payables@calder.example",
    issued: "2026-11-02",
    due: "2026-12-02",
    state: "sent",
    items: [
      { description: "Company plan, yearly", quantity: 2, rate: 2800 },
      { description: "Route report setup", quantity: 1, rate: 1840 },
      { description: "Training day", quantity: 1, rate: 1200 },
    ],
    notes: "Please use the invoice number as the payment reference.",
  },
  {
    id: "NF-2040",
    customer: "Tidewater Print",
    email: "accounts@tidewater.example",
    issued: "2026-10-28",
    due: "2026-11-27",
    state: "paid",
    items: [{ description: "Starter plan, yearly", quantity: 1, rate: 240 }],
    notes: "",
  },
];

const harbourPine: Invoice[] = [
  {
    id: "HP-3110",
    customer: "Moss & Rye Cafes",
    email: "orders@mossrye.example",
    issued: "2026-12-11",
    due: "2027-01-10",
    state: "sent",
    items: [
      { description: "Oak bistro table", quantity: 14, rate: 420 },
      { description: "Delivery and assembly", quantity: 1, rate: 680 },
    ],
    notes: "Assembly before opening hours.",
  },
  {
    id: "HP-3109",
    customer: "Fenwick Labs",
    email: "ap@fenwick.example",
    issued: "2026-12-03",
    due: "2027-01-02",
    state: "paid",
    items: [{ description: "Standing desk, ash", quantity: 9, rate: 890 }],
    notes: "",
  },
  {
    id: "HP-3108",
    customer: "Alder Hotels",
    email: "purchasing@alder.example",
    issued: "2026-11-08",
    due: "2026-12-08",
    state: "sent",
    items: [{ description: "Reading chair, walnut", quantity: 36, rate: 650 }],
    notes: "Second half of the order follows in January.",
  },
];

const lumen: Invoice[] = [
  {
    id: "LS-2012",
    customer: "Osprey Dental Group",
    email: "accounts@osprey.example",
    issued: "2026-12-14",
    due: "2027-01-13",
    state: "draft",
    items: [
      { description: "Team portraits, per person", quantity: 22, rate: 95 },
      { description: "Retouching, per hour", quantity: 6, rate: 70 },
    ],
    notes: "",
  },
  {
    id: "LS-2011",
    customer: "Harbour & Pine",
    email: "finance@harbourpine.example",
    issued: "2026-12-02",
    due: "2027-01-01",
    state: "sent",
    items: [{ description: "Showroom shoot, deposit", quantity: 1, rate: 1200 }],
    notes: "",
  },
];

export const invoicesByTenant: Record<TenantId, Invoice[]> = {
  northfold,
  "harbour-pine": harbourPine,
  lumen,
};
