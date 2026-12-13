export const eventKinds = [
  { value: "meeting", label: "Meeting" },
  { value: "focus", label: "Focus time" },
  { value: "deadline", label: "Deadline" },
] as const;

export type EventKind = (typeof eventKinds)[number]["value"];

export interface PlannerEvent {
  id: string;
  title: string;
  kind: EventKind;
  /** Local ISO date and time, without an offset. */
  start: string;
  end: string;
  people: string[];
  notes: string;
}

export const plannerViews = [
  { value: "timeGridDay", label: "Day" },
  { value: "timeGridWeek", label: "Week" },
  { value: "dayGridMonth", label: "Month" },
] as const;

export type PlannerView = (typeof plannerViews)[number]["value"];
