"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { sampleNow } from "@/shared/lib/clock";
import { currentPerson } from "@/shared/lib/people";
import { Button } from "@/shared/ui/button";
import { Drawer } from "@/shared/ui/drawer";
import { Field, Input, Textarea } from "@/shared/ui/field";
import { FormSelect } from "@/shared/ui/form-fields";
import { faqTopics } from "../data";
import type { SupportTicket, TicketPriority } from "../model/types";

const ticketSchema = z.object({
  subject: z.string().trim().min(5, "Summarize your question in one line"),
  topic: z.string().min(1, "Pick a topic"),
  priority: z.enum(["normal", "high", "urgent"]),
  summary: z.string().trim().min(10, "Add enough context to investigate"),
});

type TicketValues = z.infer<typeof ticketSchema>;

const priorityOptions: readonly { value: TicketPriority; label: string }[] = [
  { value: "normal", label: "Normal" },
  { value: "high", label: "High" },
  { value: "urgent", label: "Urgent" },
];

interface TicketDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  nextNumber: string;
  onSave: (ticket: SupportTicket) => void;
}

/** Side drawer form to open a new workspace support ticket. */
export function TicketDrawer({
  open,
  onOpenChange,
  nextNumber,
  onSave,
}: TicketDrawerProps) {
  const topicOptions = faqTopics.map((topic) => ({
    value: topic.label,
    label: topic.label,
  }));

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TicketValues>({
    resolver: zodResolver(ticketSchema),
    defaultValues: {
      subject: "",
      topic: topicOptions[0]?.value ?? "Billing & invoices",
      priority: "normal",
      summary: "",
    },
  });

  const submit = handleSubmit((values) => {
    onSave({
      id: `tk-${crypto.randomUUID()}`,
      number: nextNumber,
      subject: values.subject,
      topic: values.topic,
      priority: values.priority,
      summary: values.summary,
      requester: currentPerson.id,
      status: "open",
      createdAt: format(sampleNow(), "yyyy-MM-dd"),
    });
    reset();
    onOpenChange(false);
  });

  return (
    <Drawer open={open} onOpenChange={onOpenChange} title="Open support ticket">
      <form onSubmit={submit} className="flex flex-1 flex-col gap-4 p-6">
        <Field label="Subject" required error={errors.subject?.message}>
          <Input
            {...register("subject")}
            placeholder="Invoice export missing VAT number"
          />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormSelect
            control={control}
            name="topic"
            label="Topic"
            required
            options={topicOptions}
          />
          <FormSelect
            control={control}
            name="priority"
            label="Priority"
            required
            options={priorityOptions}
          />
        </div>
        <Field label="Details" required error={errors.summary?.message}>
          <Textarea
            {...register("summary")}
            placeholder="Include what happened and what you expected."
          />
        </Field>
        <div className="mt-auto flex justify-end gap-2 border-t border-line pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Submit ticket
          </Button>
        </div>
      </form>
    </Drawer>
  );
}
