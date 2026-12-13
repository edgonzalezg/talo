import type { TenantId } from "@/shared/tenancy/tenants";
import type { Expense } from "../model/types";

/** Sample expenses of each workspace. */
export const expenseSamples: Record<TenantId, readonly Expense[]> = {
  northfold: [
    { id: "e1", what: "Train to Edinburgh", person: "rafael", category: "travel", amount: 164.5, date: "2026-12-11", state: "waiting" },
    { id: "e2", what: "Lunch with Fenwick Labs", person: "rafael", category: "meals", amount: 88.2, date: "2026-12-11", state: "waiting" },
    { id: "e3", what: "Font license", person: "paloma", category: "software", amount: 240, date: "2026-12-09", state: "waiting" },
    { id: "e4", what: "Desk lamp", person: "owen", category: "office", amount: 59.9, date: "2026-12-04", state: "approved" },
    { id: "e5", what: "Load testing credits", person: "teodor", category: "software", amount: 310, date: "2026-12-02", state: "approved" },
    { id: "e6", what: "Taxi after the release", person: "idris", category: "travel", amount: 42.75, date: "2026-11-27", state: "declined" },
    { id: "e7", what: "Conference ticket", person: "aiko", category: "travel", amount: 420, date: "2026-11-19", state: "approved" },
  ],
  "harbour-pine": [
    { id: "e1", what: "Saw blades", person: "tomas", category: "materials", amount: 486, date: "2026-12-13", state: "waiting" },
    { id: "e2", what: "Van hire, two days", person: "emeka", category: "travel", amount: 212, date: "2026-12-08", state: "approved" },
    { id: "e3", what: "Showroom flowers", person: "lucia", category: "office", amount: 74.3, date: "2026-12-07", state: "approved" },
  ],
  lumen: [
    { id: "e1", what: "Backdrop paper", person: "hana", category: "materials", amount: 96, date: "2026-12-10", state: "waiting" },
  ],
};
