"use client";

import { formatDate } from "@/shared/lib/format";
import { currentPerson } from "@/shared/lib/people";
import { Button } from "@/shared/ui/button";
import { Dialog } from "@/shared/ui/dialog";
import type { PlannerEvent } from "../model/types";
import { EventForm, type EventFormValues } from "./event-form";

/** Event to edit, or the time picked for a new one. */
export type EventTarget =
  | { event: PlannerEvent }
  | { start: string; end: string };

interface EventDialogProps {
  target: EventTarget | null;
  onClose: () => void;
  onSave: (event: PlannerEvent) => void;
  onDelete: (event: PlannerEvent) => void;
}

/** Turns the target of the dialog into form values. */
function toFormValues(target: EventTarget): EventFormValues {
  const event = "event" in target ? target.event : undefined;
  const { start, end } = "event" in target ? target.event : target;
  return {
    title: event?.title ?? "",
    kind: event?.kind ?? "meeting",
    date: formatDate(start, "yyyy-MM-dd"),
    from: formatDate(start, "HH:mm"),
    to: formatDate(end, "HH:mm"),
    people: event?.people ?? [currentPerson.id],
    notes: event?.notes ?? "",
  };
}

/** Creates an event or edits an existing one. */
export function EventDialog({
  target,
  onClose,
  onSave,
  onDelete,
}: EventDialogProps) {
  const event = target && "event" in target ? target.event : undefined;

  const submit = ({ date, from, to, ...values }: EventFormValues) =>
    onSave({
      ...values,
      id: event?.id ?? crypto.randomUUID(),
      start: `${date}T${from}:00`,
      end: `${date}T${to}:00`,
    });

  return (
    <Dialog
      open={target !== null}
      onOpenChange={(open) => !open && onClose()}
      title={event ? "Edit event" : "New event"}
    >
      {target && (
        <EventForm
          defaultValues={toFormValues(target)}
          submitLabel={event ? "Save changes" : "Add event"}
          onSubmit={submit}
          secondaryAction={
            event && (
              <Button
                variant="ghost"
                onClick={() => onDelete(event)}
                className="-ms-3.5 text-danger-ink hover:text-danger-ink"
              >
                Delete event
              </Button>
            )
          }
        />
      )}
    </Dialog>
  );
}
