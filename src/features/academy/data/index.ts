import type { TenantId } from "@/shared/tenancy/tenants";
import type { Course } from "../model/types";

const coreCourses: readonly Course[] = [
  {
    id: "crs-1",
    title: "Multi-tenant operations fundamentals",
    track: "Operations",
    instructor: "maren",
    description: "How workspaces isolate customer records, billing cycles and team permissions.",
    lessons: [
      { id: "les-1", title: "Workspace boundaries and roles", durationMin: 12, summary: "Understand owner, admin, member and guest scopes before inviting external collaborators.", completed: true },
      { id: "les-2", title: "Daily brief and triage cadence", durationMin: 15, summary: "Use overview area perspectives to review overdue invoices and shipping bottlenecks every morning.", completed: true },
      { id: "les-3", title: "Audit logs and export hygiene", durationMin: 10, summary: "Verify activity entries before quarterly close and customer security reviews.", completed: false },
    ],
  },
  {
    id: "crs-2",
    title: "Calm design systems with tokens",
    track: "Design",
    instructor: "paloma",
    description: "Authoring YAML themes, checking light/dark contrast and building accessible Base UI primitives.",
    lessons: [
      { id: "les-4", title: "Semantic color roles and hairlines", durationMin: 14, summary: "Map raw palette stops into surface, ink, line and accent tokens without hard-coded values.", completed: true },
      { id: "les-5", title: "Keyboard focus and motion restraint", durationMin: 18, summary: "Keep transitions between 120 ms and 350 ms and honor reduced-motion preferences everywhere.", completed: false },
    ],
  },
  {
    id: "crs-3",
    title: "Reliable billing and webhook automation",
    track: "Engineering",
    instructor: "idris",
    description: "Verify HMAC signatures, handle retries safely and reconcile invoices automatically.",
    lessons: [
      { id: "les-6", title: "Idempotent webhook consumers", durationMin: 20, summary: "Deduplicate retried deliveries by event id and log payload digests cleanly.", completed: false },
      { id: "les-7", title: "Proration and seat limit checks", durationMin: 16, summary: "Keep plan upgrades predictable across monthly and yearly billing cycles.", completed: false },
    ],
  },
];

/** Initial training catalog per workspace. */
export const initialCourses: Record<TenantId, readonly Course[]> = {
  northfold: coreCourses,
  "harbour-pine": coreCourses.slice(0, 2),
  lumen: coreCourses.slice(0, 2),
};
