import type { TenantId } from "@/shared/tenancy/tenants";
import type { Goal } from "../model/types";

export const goalStages = [
  { id: "draft", label: "Defined", detail: "Scope signed off" },
  { id: "active", label: "In motion", detail: "Weekly check-ins" },
  { id: "verify", label: "Verifying", detail: "Final metrics" },
  { id: "closed", label: "Reviewed", detail: "Retrospective logged" },
] as const;

/** Sample objectives separated by workspace. */
export const initialGoals: Record<TenantId, readonly Goal[]> = {
  northfold: [
    {
      id: "g-1",
      title: "Ship winter platform release",
      summary: "Deliver instant workspace switching, audit exports and zero-downtime theme compilation.",
      owner: "idris",
      quarter: "Q4 2026",
      status: "on-track",
      stage: 2,
      results: [
        { id: "kr-1", label: "Cut cold route transition under 120 ms", progress: 86, target: "< 120 ms" },
        { id: "kr-2", label: "Migrate 100% of billing webhooks to signed v2", progress: 72, target: "100%" },
        { id: "kr-3", label: "Zero Sev-1 regressions across beta tenants", progress: 100, target: "0 issues" },
      ],
    },
    {
      id: "g-2",
      title: "Raise net revenue retention to 112%",
      summary: "Expand annual commitments with mid-market accounts and close trial-to-paid leaks.",
      owner: "rafael",
      quarter: "Q4 2026",
      status: "at-risk",
      stage: 1,
      results: [
        { id: "kr-4", label: "Convert 28% of qualified trials within 14 days", progress: 58, target: "28%" },
        { id: "kr-5", label: "Renew top 15 accounts on yearly billing", progress: 64, target: "15 accounts" },
      ],
    },
    {
      id: "g-3",
      title: "Close support response SLA under 2 hours",
      summary: "Publish self-serve playbooks and route billing questions straight to finance.",
      owner: "owen",
      quarter: "Q4 2026",
      status: "completed",
      stage: 3,
      results: [
        { id: "kr-6", label: "Median first reply under 90 minutes", progress: 100, target: "90 min" },
        { id: "kr-7", label: "Publish 24 verified help center guides", progress: 100, target: "24 guides" },
      ],
    },
  ],
  "harbour-pine": [
    {
      id: "hp-g1",
      title: "Expand Nordic showroom fulfillment",
      summary: "Reduce lead times on custom timber orders across Bergen, Stockholm and Copenhagen.",
      owner: "greta",
      quarter: "Q4 2026",
      status: "on-track",
      stage: 2,
      results: [
        { id: "hp-kr1", label: "Deliver 97% of trade orders on schedule", progress: 84, target: "97%" },
        { id: "hp-kr2", label: "Onboard two regional freight partners", progress: 100, target: "2 partners" },
      ],
    },
  ],
  lumen: [
    {
      id: "lu-g1",
      title: "Book full Q1 editorial calendar",
      summary: "Lock recurring portrait and architecture retainers before January.",
      owner: "soren",
      quarter: "Q4 2026",
      status: "on-track",
      stage: 1,
      results: [
        { id: "lu-kr1", label: "Sign 6 recurring studio clients", progress: 67, target: "6 clients" },
        { id: "lu-kr2", label: "Deliver retouching turnarounds inside 48 hours", progress: 90, target: "48 hours" },
      ],
    },
  ],
};
