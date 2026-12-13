import type { TenantId } from "@/shared/tenancy/tenants";
import type { PlannerEvent } from "../model/types";

export const eventsByTenant: Record<TenantId, PlannerEvent[]> = {
  northfold: [
    { id: "e1", title: "Quarter planning", kind: "meeting", start: "2026-12-01T10:00:00", end: "2026-12-01T11:30:00", people: ["maren", "nadia", "idris"], notes: "" },
    { id: "e2", title: "Customer interviews", kind: "meeting", start: "2026-12-03T14:00:00", end: "2026-12-03T16:00:00", people: ["paloma", "rafael"], notes: "Two calls back to back." },
    { id: "e3", title: "Close November books", kind: "deadline", start: "2026-12-04T17:00:00", end: "2026-12-04T17:30:00", people: ["nadia"], notes: "" },
    { id: "e4", title: "Design critique", kind: "meeting", start: "2026-12-08T11:00:00", end: "2026-12-08T12:00:00", people: ["paloma", "idris"], notes: "" },
    { id: "e5", title: "Security review", kind: "meeting", start: "2026-12-10T09:30:00", end: "2026-12-10T10:30:00", people: ["idris", "teodor"], notes: "" },
    { id: "e6", title: "Report writing", kind: "focus", start: "2026-12-11T13:00:00", end: "2026-12-11T15:30:00", people: ["aiko"], notes: "" },
    { id: "e7", title: "Winter release review", kind: "meeting", start: "2026-12-14T11:00:00", end: "2026-12-14T12:00:00", people: ["maren", "idris", "paloma", "teodor"], notes: "Go through the two cards in review." },
    { id: "e8", title: "Harbour & Pine renewal call", kind: "meeting", start: "2026-12-14T13:30:00", end: "2026-12-14T14:15:00", people: ["maren", "rafael"], notes: "" },
    { id: "e9", title: "Budget draft", kind: "focus", start: "2026-12-14T15:00:00", end: "2026-12-14T16:30:00", people: ["maren"], notes: "" },
    { id: "e10", title: "Support handover", kind: "meeting", start: "2026-12-14T16:30:00", end: "2026-12-14T17:00:00", people: ["maren", "owen", "aiko"], notes: "" },
    { id: "e11", title: "Retention numbers", kind: "meeting", start: "2026-12-15T10:00:00", end: "2026-12-15T10:45:00", people: ["aiko", "maren"], notes: "" },
    { id: "e12", title: "Pairing on search", kind: "focus", start: "2026-12-15T13:00:00", end: "2026-12-15T15:00:00", people: ["teodor", "idris"], notes: "" },
    { id: "e13", title: "Invoice actions ready", kind: "deadline", start: "2026-12-16T16:00:00", end: "2026-12-16T16:30:00", people: ["idris"], notes: "" },
    { id: "e14", title: "Hiring sync", kind: "meeting", start: "2026-12-17T09:30:00", end: "2026-12-17T10:15:00", people: ["maren", "nadia"], notes: "" },
    { id: "e15", title: "Calder Freight follow-up", kind: "meeting", start: "2026-12-17T12:00:00", end: "2026-12-17T12:45:00", people: ["rafael", "nadia"], notes: "Invoice NF-2041 is still open." },
    { id: "e16", title: "Winter release", kind: "deadline", start: "2026-12-18T15:00:00", end: "2026-12-18T15:30:00", people: ["idris", "maren"], notes: "" },
    { id: "e17", title: "Year in review", kind: "meeting", start: "2026-12-22T11:00:00", end: "2026-12-22T12:30:00", people: ["maren", "nadia", "rafael"], notes: "" },
    { id: "e18", title: "Plan January sprints", kind: "focus", start: "2026-12-29T10:00:00", end: "2026-12-29T12:00:00", people: ["idris"], notes: "" },
  ],
  "harbour-pine": [
    { id: "e1", title: "Timber delivery", kind: "deadline", start: "2026-12-09T08:00:00", end: "2026-12-09T08:30:00", people: ["emeka", "tomas"], notes: "" },
    { id: "e2", title: "Workshop stand-up", kind: "meeting", start: "2026-12-14T08:30:00", end: "2026-12-14T09:00:00", people: ["tomas", "emeka"], notes: "" },
    { id: "e3", title: "Northfold renewal call", kind: "meeting", start: "2026-12-14T13:30:00", end: "2026-12-14T14:15:00", people: ["greta", "maren"], notes: "" },
    { id: "e4", title: "Chair prototype review", kind: "meeting", start: "2026-12-16T10:00:00", end: "2026-12-16T11:00:00", people: ["greta", "tomas", "lucia"], notes: "Third round." },
    { id: "e5", title: "Showroom shoot", kind: "focus", start: "2026-12-17T09:00:00", end: "2026-12-17T13:00:00", people: ["lucia"], notes: "Lumen Studio brings the lights." },
    { id: "e6", title: "Workshop closes for the year", kind: "deadline", start: "2026-12-23T16:00:00", end: "2026-12-23T16:30:00", people: ["tomas"], notes: "" },
  ],
  lumen: [
    { id: "e1", title: "Osprey portraits", kind: "focus", start: "2026-12-10T09:00:00", end: "2026-12-10T14:00:00", people: ["hana"], notes: "" },
    { id: "e2", title: "Retouching", kind: "focus", start: "2026-12-14T14:00:00", end: "2026-12-14T17:00:00", people: ["hana"], notes: "" },
    { id: "e3", title: "Showroom shoot", kind: "meeting", start: "2026-12-17T09:00:00", end: "2026-12-17T13:00:00", people: ["hana", "soren"], notes: "Harbour & Pine, Bristol." },
  ],
};
