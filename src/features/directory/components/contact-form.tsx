"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import type { Customer } from "@/shared/customers/types";
import { Button } from "@/shared/ui/button";
import { DialogActions } from "@/shared/ui/dialog";
import { Field, Input } from "@/shared/ui/field";
import { FormCombobox } from "@/shared/ui/form-fields";

const contactSchema = z.object({
  customerId: z.string().min(1, "Pick a company."),
  name: z.string().trim().min(2, "Write the name of the person."),
  role: z.string().trim(),
  email: z.email("Write a full email address, such as ana@company.com."),
  phone: z.string().trim(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

interface ContactFormProps {
  customers: readonly Customer[];
  /** Company chosen when the form opens. */
  customerId: string;
  onSubmit: (values: ContactFormValues) => void;
  onCancel: () => void;
}

/** Fields of a new contact and the company it belongs to. */
export function ContactForm({
  customers,
  customerId,
  onSubmit,
  onCancel,
}: ContactFormProps) {
  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { customerId, name: "", role: "", email: "", phone: "" },
  });

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4"
    >
      <FormCombobox
        control={control}
        name="customerId"
        label="Company"
        options={customers.map(({ id, name }) => ({ value: id, label: name }))}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" required error={errors.name?.message}>
          <Input autoComplete="off" {...register("name")} />
        </Field>
        <Field label="Role">
          <Input autoComplete="off" {...register("role")} />
        </Field>
        <Field label="Email" required error={errors.email?.message}>
          <Input type="email" autoComplete="off" {...register("email")} />
        </Field>
        <Field label="Phone">
          <Input type="tel" autoComplete="off" {...register("phone")} />
        </Field>
      </div>
      <DialogActions>
        <Button onClick={onCancel}>Cancel</Button>
        <Button type="submit" variant="primary">
          Add contact
        </Button>
      </DialogActions>
    </form>
  );
}
