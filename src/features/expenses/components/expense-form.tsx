"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { SAMPLE_NOW } from "@/shared/lib/clock";
import { Button } from "@/shared/ui/button";
import { DialogActions } from "@/shared/ui/dialog";
import { Field, Input } from "@/shared/ui/field";
import {
  FormDateField,
  FormNumberField,
  FormSelect,
} from "@/shared/ui/form-fields";
import { categories } from "../model/types";

const today = SAMPLE_NOW.slice(0, 10);

const expenseSchema = z.object({
  what: z.string().trim().min(3, "Say what it was for."),
  amount: z
    .number({ error: "Enter the amount." })
    .positive("Enter an amount above zero."),
  date: z
    .string()
    .min(1, "Pick a date.")
    .refine((date) => date <= today, "The date is in the future."),
  category: z.enum(categories.map(({ value }) => value)),
});

export type ExpenseFormValues = z.infer<typeof expenseSchema>;

interface ExpenseFormProps {
  onSubmit: (values: ExpenseFormValues) => void;
  onCancel: () => void;
}

/** Fields of a new expense. */
export function ExpenseForm({ onSubmit, onCancel }: ExpenseFormProps) {
  const { control, register, handleSubmit, formState } =
    useForm<ExpenseFormValues>({
      resolver: zodResolver(expenseSchema),
      defaultValues: { what: "", amount: 0, date: today, category: "travel" },
    });

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
      <Field label="What for" required error={formState.errors.what?.message}>
        <Input autoComplete="off" {...register("what")} />
      </Field>
      <div className="grid gap-4 sm:grid-cols-3">
        <FormNumberField
          control={control}
          name="amount"
          label="Amount"
          min={0}
          format={{ style: "currency", currency: "USD" }}
          required
        />
        <FormDateField control={control} name="date" label="Date" required />
        <FormSelect
          control={control}
          name="category"
          label="Category"
          options={categories}
        />
      </div>
      <DialogActions>
        <Button onClick={onCancel}>Cancel</Button>
        <Button type="submit" variant="primary">
          Send for approval
        </Button>
      </DialogActions>
    </form>
  );
}
