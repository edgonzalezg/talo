"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import type { ReactNode } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { usePeople } from "@/shared/tenancy/tenant-context";
import { Button } from "@/shared/ui/button";
import { Field, Input, Textarea } from "@/shared/ui/field";
import {
  FormCheckbox,
  FormDateField,
  FormSelect,
} from "@/shared/ui/form-fields";
import { columns } from "../model/types";

const cardSchema = z.object({
  title: z.string().trim().min(3, "Write a title with at least 3 letters."),
  notes: z.string(),
  assignee: z.string(),
  due: z.iso.date("Pick a due date."),
  urgent: z.boolean(),
  column: z.enum(["todo", "doing", "review", "done"]),
});

export type CardFormValues = z.infer<typeof cardSchema>;

const columnOptions = columns.map(({ id, title }) => ({
  value: id,
  label: title,
}));

interface CardFormProps {
  defaultValues: CardFormValues;
  submitLabel: string;
  onSubmit: (values: CardFormValues) => void;
  /** Extra action at the start of the footer, such as delete. */
  secondaryAction?: ReactNode;
}

/** Fields of a card, for creating and editing. */
export function CardForm({
  defaultValues,
  submitLabel,
  onSubmit,
  secondaryAction,
}: CardFormProps) {
  const people = usePeople();
  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CardFormValues>({
    resolver: zodResolver(cardSchema),
    defaultValues,
  });

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-1 flex-col gap-4"
    >
      <Field label="Title" required error={errors.title?.message}>
        <Input {...register("title")} />
      </Field>
      <div className="grid grid-cols-2 gap-4">
        <FormSelect
          control={control}
          name="column"
          label="Stage"
          options={columnOptions}
        />
        <FormDateField control={control} name="due" label="Due" required />
      </div>
      <FormSelect
        control={control}
        name="assignee"
        label="Assigned to"
        options={people.map(({ id, name }) => ({ value: id, label: name }))}
      />
      <Field label="Notes">
        <Textarea {...register("notes")} />
      </Field>
      <FormCheckbox control={control} name="urgent" label="Urgent" />
      <footer className="mt-auto flex items-center justify-between gap-3 pt-4">
        {secondaryAction ?? <span />}
        <Button type="submit" variant="primary">
          {submitLabel}
        </Button>
      </footer>
    </form>
  );
}
