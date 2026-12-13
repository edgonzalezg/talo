"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import type { ReactNode } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { usePeople } from "@/shared/tenancy/tenant-context";
import { Button } from "@/shared/ui/button";
import { Field, Input, Textarea } from "@/shared/ui/field";
import {
  CheckboxField,
  FormDateField,
  FormSelect,
  FormTimeField,
} from "@/shared/ui/form-fields";
import { eventKinds } from "../model/types";

const eventSchema = z
  .object({
    title: z.string().trim().min(1, "Give the event a name."),
    kind: z.enum(["meeting", "focus", "deadline"]),
    date: z.iso.date("Pick a date."),
    from: z.string().min(1, "Pick a start time."),
    to: z.string().min(1, "Pick an end time."),
    people: z.array(z.string()),
    notes: z.string(),
  })
  .refine(({ from, to }) => !from || !to || to > from, {
    path: ["to"],
    message: "End after the start time.",
  });

export type EventFormValues = z.infer<typeof eventSchema>;

interface EventFormProps {
  defaultValues: EventFormValues;
  submitLabel: string;
  onSubmit: (values: EventFormValues) => void;
  /** Extra action at the start of the footer, such as delete. */
  secondaryAction?: ReactNode;
}

/** Fields of an event, for creating and editing. */
export function EventForm({
  defaultValues,
  submitLabel,
  onSubmit,
  secondaryAction,
}: EventFormProps) {
  const people = usePeople();
  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EventFormValues>({
    resolver: zodResolver(eventSchema),
    defaultValues,
  });

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4"
    >
      <Field label="Name" required error={errors.title?.message}>
        <Input {...register("title")} />
      </Field>
      <div className="grid grid-cols-2 gap-4">
        <FormSelect
          control={control}
          name="kind"
          label="Type"
          options={eventKinds}
        />
        <FormDateField control={control} name="date" label="Date" required />
        <FormTimeField control={control} name="from" label="From" required />
        <FormTimeField control={control} name="to" label="To" required />
      </div>
      <Controller
        control={control}
        name="people"
        render={({ field }) => (
          <fieldset>
            <legend className="mb-2 text-sm font-medium">People</legend>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              {people.map(({ id, name }) => (
                <CheckboxField
                  key={id}
                  label={name}
                  checked={field.value.includes(id)}
                  onCheckedChange={(checked) =>
                    field.onChange(
                      checked
                        ? [...field.value, id]
                        : field.value.filter((item) => item !== id),
                    )
                  }
                />
              ))}
            </div>
          </fieldset>
        )}
      />
      <Field label="Notes">
        <Textarea {...register("notes")} />
      </Field>
      <footer className="mt-2 flex items-center justify-between gap-3">
        {secondaryAction ?? <span />}
        <Button type="submit" variant="primary">
          {submitLabel}
        </Button>
      </footer>
    </form>
  );
}
