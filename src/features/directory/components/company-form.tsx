"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { cities, cityIds, stages } from "@/shared/customers/types";
import { usePeople } from "@/shared/tenancy/tenant-context";
import { Button } from "@/shared/ui/button";
import { DialogActions } from "@/shared/ui/dialog";
import { Field, Input } from "@/shared/ui/field";
import { FormCombobox, FormNumberField, FormSelect } from "@/shared/ui/form-fields";

const companySchema = z.object({
  name: z.string().trim().min(2, "Write the name of the company."),
  industry: z.string().trim().min(2, "Say what the company does."),
  stage: z.enum(["customer", "trial", "partner", "former"]),
  city: z.enum(cityIds),
  owner: z.string(),
  revenue: z.number("Write an amount, or 0.").min(0),
});

export type CompanyFormValues = z.infer<typeof companySchema>;

const cityOptions = cityIds.map((id) => ({ value: id, label: cities[id].name }));

interface CompanyFormProps {
  defaultValues: CompanyFormValues;
  submitLabel: string;
  onSubmit: (values: CompanyFormValues) => void;
  onCancel: () => void;
}

/** Fields of a company, for creating and editing. */
export function CompanyForm({
  defaultValues,
  submitLabel,
  onSubmit,
  onCancel,
}: CompanyFormProps) {
  const people = usePeople();
  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CompanyFormValues>({
    resolver: zodResolver(companySchema),
    defaultValues,
  });

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4"
    >
      <Field label="Name" required error={errors.name?.message}>
        <Input autoComplete="off" {...register("name")} />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Industry" required error={errors.industry?.message}>
          <Input autoComplete="off" {...register("industry")} />
        </Field>
        <FormCombobox control={control} name="city" label="City" options={cityOptions} />
        <FormSelect control={control} name="stage" label="Stage" options={stages} />
        <FormNumberField
          control={control}
          name="revenue"
          label="Dollars per year"
          min={0}
        />
      </div>
      <FormSelect
        control={control}
        name="owner"
        label="Looked after by"
        options={people.map(({ id, name }) => ({ value: id, label: name }))}
      />
      <DialogActions>
        <Button onClick={onCancel}>Cancel</Button>
        <Button type="submit" variant="primary">
          {submitLabel}
        </Button>
      </DialogActions>
    </form>
  );
}
