import type { TenantId } from "@/shared/tenancy/tenants";
import type { NoteDoc } from "../model/types";

/** Seed notes per workspace. */
export const initialNotes: Record<TenantId, readonly NoteDoc[]> = {
  northfold: [
    {
      id: "nt-1",
      title: "Winter release readiness checklist",
      folder: "specs",
      author: "idris",
      updatedAt: "2026-12-14",
      pinned: true,
      body: "## Scope\n\nAll workspace routes now run on the single-sheet layout with zero sideways scroll at 390 px.\n\n- Verify signed webhook retries on `v2/events`\n- Confirm storage warning thresholds before January billing\n\n> Ship only after the visual baseline diff is zero across light and dark.",
    },
    {
      id: "nt-2",
      title: "Harbour & Pine renewal notes",
      folder: "meetings",
      author: "rafael",
      updatedAt: "2026-12-12",
      body: "## Renewal call\n\nGreta requested two additional regional seats for the Bergen and Stockholm showrooms.\n\n- Keep yearly discount at **2 months free**\n- Send updated order schedule by Wednesday",
    },
    {
      id: "nt-3",
      title: "Why we keep state marks instead of pills",
      folder: "decisions",
      author: "paloma",
      updatedAt: "2026-12-10",
      body: "## Decision\n\nTables stay calm when status is a small square mark beside plain text. Reserve color for accent and state only.",
    },
  ],
  "harbour-pine": [
    {
      id: "hp-nt1",
      title: "Oak chair prototype review",
      folder: "meetings",
      author: "greta",
      updatedAt: "2026-12-13",
      pinned: true,
      body: "## Workshop feedback\n\n- Narrow the backrest joinery by `4 mm`\n- Switch finish sample to matte oil before trade photography",
    },
  ],
  lumen: [
    {
      id: "lu-nt1",
      title: "Osprey portrait lighting plan",
      folder: "specs",
      author: "hana",
      updatedAt: "2026-12-14",
      pinned: true,
      body: "## Set notes\n\nUse north window key light with negative fill on the right. Deliver 18 graded selects by Friday.",
    },
  ],
};
