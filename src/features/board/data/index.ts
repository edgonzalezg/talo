import type { TenantId } from "@/shared/tenancy/tenants";
import type { BoardOrder, Card } from "../model/types";

/** Board a workspace starts with. */
interface BoardSeed {
  title: string;
  /** Start of every card id. */
  prefix: string;
  cards: readonly Card[];
  order: BoardOrder;
}

export const boards: Record<TenantId, BoardSeed> = {
  northfold: {
    title: "Winter release",
    prefix: "WR",
    cards: [
      { id: "WR-31", title: "Write the migration guide for saved filters", notes: "Cover the old query format and the new one side by side.", assignee: "teodor", due: "2026-12-18", urgent: false },
      { id: "WR-34", title: "Collect feedback from the three beta customers", notes: "Calls are booked with Harbour & Pine and Calder Freight.", assignee: "rafael", due: "2026-12-21", urgent: false },
      { id: "WR-36", title: "Decide what happens to files from closed accounts", notes: "", assignee: "nadia", due: "2027-01-08", urgent: false },
      { id: "WR-22", title: "Bulk actions on the invoice list", notes: "Send, mark as paid and export.", assignee: "idris", due: "2026-12-16", urgent: true },
      { id: "WR-27", title: "Keyboard support for moving cards", notes: "Space to lift, arrows to move, Escape to cancel.", assignee: "paloma", due: "2026-12-17", urgent: false },
      { id: "WR-28", title: "Cut the cold start of the report service", notes: "Target is under 800 ms.", assignee: "teodor", due: "2026-12-19", urgent: false },
      { id: "WR-18", title: "New empty states for the file vault", notes: "Copy is approved, illustrations were dropped.", assignee: "paloma", due: "2026-12-14", urgent: true },
      { id: "WR-19", title: "Retention report by signup month", notes: "Check the December cohort, it is still partial.", assignee: "aiko", due: "2026-12-15", urgent: false },
      { id: "WR-11", title: "Two-step sign-in for owners", notes: "", assignee: "idris", due: "2026-12-09", urgent: false },
      { id: "WR-14", title: "Faster search in support history", notes: "", assignee: "owen", due: "2026-12-11", urgent: false },
    ],
    order: {
      todo: ["WR-31", "WR-34", "WR-36"],
      doing: ["WR-22", "WR-27", "WR-28"],
      review: ["WR-18", "WR-19"],
      done: ["WR-11", "WR-14"],
    },
  },
  "harbour-pine": {
    title: "Spring collection",
    prefix: "SC",
    cards: [
      { id: "SC-12", title: "Photograph the oak dining set", notes: "Lumen Studio has the showroom on December 17.", assignee: "lucia", due: "2026-12-17", urgent: false },
      { id: "SC-15", title: "Price the extendable table", notes: "", assignee: "greta", due: "2026-12-22", urgent: false },
      { id: "SC-9", title: "Third prototype of the reading chair", notes: "The back rest needs four more degrees.", assignee: "tomas", due: "2026-12-16", urgent: true },
      { id: "SC-7", title: "Book the trucks for January", notes: "", assignee: "emeka", due: "2026-12-18", urgent: false },
      { id: "SC-4", title: "Choose the oil finish", notes: "Linseed won over hard wax.", assignee: "tomas", due: "2026-12-04", urgent: false },
    ],
    order: {
      todo: ["SC-12", "SC-15"],
      doing: ["SC-9"],
      review: ["SC-7"],
      done: ["SC-4"],
    },
  },
  lumen: {
    title: "December shoots",
    prefix: "DS",
    cards: [
      { id: "DS-6", title: "Scout the Harbour & Pine showroom", notes: "Check the light before noon.", assignee: "hana", due: "2026-12-16", urgent: true },
      { id: "DS-5", title: "Retouch the Osprey portraits", notes: "", assignee: "hana", due: "2026-12-15", urgent: false },
      { id: "DS-3", title: "Renew the studio insurance", notes: "", assignee: "soren", due: "2026-12-11", urgent: false },
    ],
    order: { todo: ["DS-6"], doing: [], review: ["DS-5"], done: ["DS-3"] },
  },
};
