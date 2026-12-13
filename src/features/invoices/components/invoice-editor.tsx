"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { XIcon } from "@phosphor-icons/react";
import { useFieldArray, useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { formatMoney } from "@/shared/lib/format";
import { Button } from "@/shared/ui/button";
import { Field, Input, Textarea } from "@/shared/ui/field";
import { FormDateField, FormNumberField } from "@/shared/ui/form-fields";
import { IconButton } from "@/shared/ui/icon-button";
import { getTotal } from "../model/invoice";
import type { Invoice } from "../model/types";

const invoiceSchema = z
  .object({
    customer: z.string().trim().min(1, "Write the customer name."),
    email: z.email("Write a full email address."),
    issued: z.iso.date("Pick a date."),
    due: z.iso.date("Pick a date."),
    items: z
      .array(
        z.object({
          description: z.string().trim().min(1, "Describe this line."),
          quantity: z.number("Required").positive("Above 0"),
          rate: z.number("Required").nonnegative("0 or more"),
        }),
      )
      .min(1),
    notes: z.string(),
  })
  .refine(({ issued, due }) => due >= issued, {
    path: ["due"],
    message: "Due on or after the issue date.",
  });

export type InvoiceFormValues = z.infer<typeof invoiceSchema>;

const emptyLine = { description: "", quantity: 1, rate: 0 };

interface InvoiceEditorProps {
  defaultValues: Omit<Invoice, "id" | "state">;
  submitLabel: string;
  onSubmit: (values: InvoiceFormValues) => void;
}

/** Form of an invoice, with lines that can be added and removed. */
export function InvoiceEditor({
  defaultValues,
  submitLabel,
  onSubmit,
}: InvoiceEditorProps) {
  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<InvoiceFormValues>({
    resolver: zodResolver(invoiceSchema),
    defaultValues,
  });
  const { fields, append, remove } = useFieldArray({ control, name: "items" });
  const items = useWatch({ control, name: "items" });
  const total = getTotal(
    items.map((item) => ({
      ...item,
      quantity: item.quantity || 0,
      rate: item.rate || 0,
    })),
  );

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Customer" required error={errors.customer?.message}>
          <Input {...register("customer")} />
        </Field>
        <Field label="Email" required error={errors.email?.message}>
          <Input type="email" {...register("email")} />
        </Field>
        <FormDateField control={control} name="issued" label="Issued" required />
        <FormDateField control={control} name="due" label="Due" required />
      </div>
      <fieldset>
        <legend className="mb-2 text-sm font-medium">Lines</legend>
        <ul className="flex flex-col gap-3 border-y border-line py-3">
          {fields.map((field, index) => {
            const lineErrors = errors.items?.[index];
            return (
              <li
                key={field.id}
                className="grid grid-cols-[1fr_1fr_auto] items-start gap-2 starting:-translate-y-1.5 starting:opacity-0 transition-[opacity,translate] duration-250 ease-out sm:grid-cols-[1fr_6.5rem_7rem_auto]"
              >
                <Field
                  label={<span className="sr-only">Description</span>}
                  error={lineErrors?.description?.message}
                  className="gap-0 max-sm:col-span-3"
                >
                  <Input
                    placeholder="Description"
                    {...register(`items.${index}.description`)}
                  />
                </Field>
                <FormNumberField
                  control={control}
                  name={`items.${index}.quantity`}
                  label={<span className="sr-only">Quantity</span>}
                  min={0}
                  steppers
                  className="gap-0"
                />
                <FormNumberField
                  control={control}
                  name={`items.${index}.rate`}
                  label={<span className="sr-only">Rate in dollars</span>}
                  min={0}
                  format={{ style: "currency", currency: "USD" }}
                  className="gap-0"
                />
                <IconButton
                  label={`Remove line ${index + 1}`}
                  disabled={fields.length === 1}
                  onClick={() => remove(index)}
                >
                  <XIcon size={14} />
                </IconButton>
              </li>
            );
          })}
        </ul>
        <div className="mt-3 flex items-center justify-between gap-4">
          <Button size="sm" onClick={() => append(emptyLine)}>
            Add line
          </Button>
          <p className="text-sm">
            <span className="text-ink-subtle">Total</span>{" "}
            <output className="font-medium tabular-nums">
              {formatMoney(total)}
            </output>
          </p>
        </div>
      </fieldset>
      <Field label="Notes for the customer">
        <Textarea {...register("notes")} />
      </Field>
      <Button type="submit" variant="primary" className="self-end">
        {submitLabel}
      </Button>
    </form>
  );
}
