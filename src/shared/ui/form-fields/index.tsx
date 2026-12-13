"use client";

import type { ReactNode } from "react";
import {
  type Control,
  type FieldPath,
  type FieldValues,
  useController,
} from "react-hook-form";
import { Checkbox } from "../checkbox";
import { Combobox } from "../combobox";
import { DateField, TimeField } from "../date-field";
import { Field } from "../field";
import { NumberField } from "../number-field";
import { Select, type SelectOption } from "../select";

interface FormFieldProps<Values extends FieldValues> {
  control: Control<Values>;
  name: FieldPath<Values>;
  label: ReactNode;
  required?: boolean;
  className?: string;
}

/** Date of a React Hook Form form, with its label and message. */
export function FormDateField<Values extends FieldValues>({
  control,
  name,
  ...props
}: FormFieldProps<Values>) {
  const { field, fieldState } = useController({ control, name });
  return (
    <Field customControl error={fieldState.error?.message} {...props}>
      <DateField
        value={field.value}
        onValueChange={field.onChange}
        onBlur={field.onBlur}
      />
    </Field>
  );
}

/** Time of a React Hook Form form, with its label and message. */
export function FormTimeField<Values extends FieldValues>({
  control,
  name,
  ...props
}: FormFieldProps<Values>) {
  const { field, fieldState } = useController({ control, name });
  return (
    <Field customControl error={fieldState.error?.message} {...props}>
      <TimeField
        value={field.value}
        onValueChange={field.onChange}
        onBlur={field.onBlur}
      />
    </Field>
  );
}

interface FormNumberFieldProps<Values extends FieldValues>
  extends FormFieldProps<Values> {
  min?: number;
  format?: Intl.NumberFormatOptions;
  steppers?: boolean;
}

/** Number of a React Hook Form form, with its label and message. */
export function FormNumberField<Values extends FieldValues>({
  control,
  name,
  min,
  format,
  steppers,
  ...props
}: FormNumberFieldProps<Values>) {
  const { field, fieldState } = useController({ control, name });
  return (
    <Field error={fieldState.error?.message} {...props}>
      <NumberField
        min={min}
        format={format}
        steppers={steppers}
        value={field.value}
        onValueChange={field.onChange}
        onBlur={field.onBlur}
      />
    </Field>
  );
}

interface FormSelectProps<Values extends FieldValues>
  extends FormFieldProps<Values> {
  options: readonly SelectOption<string>[];
}

/** Select of a React Hook Form form, with its label and message. */
export function FormSelect<Values extends FieldValues>({
  control,
  name,
  options,
  ...props
}: FormSelectProps<Values>) {
  const { field, fieldState } = useController({ control, name });
  return (
    <Field customControl error={fieldState.error?.message} {...props}>
      <Select
        options={options}
        value={field.value}
        onValueChange={field.onChange}
      />
    </Field>
  );
}

/** Long list of a React Hook Form form, searched by typing. */
export function FormCombobox<Values extends FieldValues>({
  control,
  name,
  options,
  ...props
}: FormSelectProps<Values>) {
  const { field, fieldState } = useController({ control, name });
  return (
    <Field error={fieldState.error?.message} {...props}>
      <Combobox
        options={options}
        value={field.value}
        onValueChange={field.onChange}
      />
    </Field>
  );
}

/** Yes or no of a React Hook Form form, with the label beside the box. */
export function FormCheckbox<Values extends FieldValues>({
  control,
  name,
  label,
}: Pick<FormFieldProps<Values>, "control" | "name" | "label">) {
  const { field } = useController({ control, name });
  return (
    <CheckboxField
      label={label}
      checked={field.value}
      onCheckedChange={field.onChange}
    />
  );
}

interface CheckboxFieldProps {
  label: ReactNode;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}

/** Checkbox with its label beside it; both react to a click. */
export function CheckboxField({ label, ...props }: CheckboxFieldProps) {
  return (
    <label className="flex items-center gap-2.5 text-sm">
      <Checkbox {...props} />
      <span className="truncate">{label}</span>
    </label>
  );
}
