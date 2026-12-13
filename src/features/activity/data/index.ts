import type { TenantId } from "@/shared/tenancy/tenants";

export const kinds = [
  { value: "money", label: "Money" },
  { value: "people", label: "People" },
  { value: "files", label: "Files" },
  { value: "work", label: "Work" },
  { value: "security", label: "Security" },
] as const;

export type KindId = (typeof kinds)[number]["value"];

/** Something a person did in the workspace. */
export interface Activity {
  id: string;
  /** Id of the person who did it. */
  person: string;
  kind: KindId;
  /** Reads after the name, such as `sent invoice NF-2046`. */
  action: string;
  /** Local ISO date and time. */
  at: string;
}

/** Sample history of each workspace, newest first. */
export const activities: Record<TenantId, readonly Activity[]> = {
  northfold: [
    { id: "a1", person: "idris", kind: "work", action: "moved New empty states to In review", at: "2026-12-14T08:40:00" },
    { id: "a2", person: "nadia", kind: "money", action: "sent invoice NF-2046 to Harbour & Pine", at: "2026-12-14T08:12:00" },
    { id: "a3", person: "maren", kind: "security", action: "signed in from an iPhone in London", at: "2026-12-14T07:52:00" },
    { id: "a4", person: "paloma", kind: "files", action: "uploaded Brand guide 2027.pdf", at: "2026-12-11T17:26:00" },
    { id: "a5", person: "rafael", kind: "money", action: "sent an expense of $164.50", at: "2026-12-11T16:48:00" },
    { id: "a6", person: "maren", kind: "people", action: "made Nadia Karim an admin", at: "2026-12-11T11:05:00" },
    { id: "a7", person: "owen", kind: "files", action: "deleted Old price list.xlsx", at: "2026-12-10T15:31:00" },
    { id: "a8", person: "teodor", kind: "security", action: "turned on the second step", at: "2026-12-10T09:17:00" },
    { id: "a9", person: "nadia", kind: "money", action: "marked NF-2039 as paid", at: "2026-12-10T08:54:00" },
  ],
  "harbour-pine": [
    { id: "a1", person: "emeka", kind: "work", action: "confirmed the delivery from Gdansk", at: "2026-12-14T07:31:00" },
    { id: "a2", person: "tomas", kind: "money", action: "sent an expense of $486.00", at: "2026-12-13T16:20:00" },
    { id: "a3", person: "greta", kind: "people", action: "invited Maren Holt as an admin", at: "2026-12-01T10:00:00" },
  ],
  lumen: [
    { id: "a1", person: "hana", kind: "work", action: "finished Retouch the Osprey portraits", at: "2026-12-14T09:48:00" },
    { id: "a2", person: "soren", kind: "files", action: "uploaded Osprey previews.zip", at: "2026-12-12T18:02:00" },
  ],
};
