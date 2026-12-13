import type { TenantId } from "@/shared/tenancy/tenants";
import type { TimeEntry } from "../model/types";

export const weeklyTargetHours = 40;

export const projectOptions: Record<TenantId, readonly string[]> = {
  northfold: ["Winter Release", "Harbour & Pine Migration", "Design System", "Support Operations"],
  "harbour-pine": ["Nordic Showroom", "Oak Chair Prototype", "Trade Fulfillment"],
  lumen: ["Osprey Editorial", "Studio Retouching", "Client Proposals"],
};

/** Weekly sample entries per workspace. */
export const initialEntries: Record<TenantId, readonly TimeEntry[]> = {
  northfold: [
    { id: "ts-1", person: "idris", project: "Winter Release", task: "Signed webhook retries and queue metrics", date: "2026-12-14", hours: 6.5, billable: true, status: "approved" },
    { id: "ts-2", person: "paloma", project: "Design System", task: "Audit dark mode contrast tokens", date: "2026-12-14", hours: 5, billable: false, status: "submitted" },
    { id: "ts-3", person: "teodor", project: "Harbour & Pine Migration", task: "Tenant export verification", date: "2026-12-13", hours: 7.5, billable: true, status: "approved" },
    { id: "ts-4", person: "maren", project: "Winter Release", task: "Release readiness and stakeholder brief", date: "2026-12-12", hours: 4.5, billable: true, status: "submitted" },
    { id: "ts-5", person: "owen", project: "Support Operations", task: "Billing escalation playbook", date: "2026-12-11", hours: 6, billable: false, status: "draft" },
  ],
  "harbour-pine": [
    { id: "hp-ts1", person: "tomas", project: "Oak Chair Prototype", task: "Joinery tolerances and oil sample", date: "2026-12-14", hours: 8, billable: true, status: "approved" },
    { id: "hp-ts2", person: "emeka", project: "Trade Fulfillment", task: "Rotterdam customs paperwork", date: "2026-12-13", hours: 6.5, billable: true, status: "submitted" },
  ],
  lumen: [
    { id: "lu-ts1", person: "hana", project: "Osprey Editorial", task: "Portrait color grading", date: "2026-12-14", hours: 5.5, billable: true, status: "approved" },
    { id: "lu-ts2", person: "soren", project: "Client Proposals", task: "Q1 retainer schedule", date: "2026-12-12", hours: 3, billable: false, status: "draft" },
  ],
};
