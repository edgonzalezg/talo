"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { sampleNow } from "@/shared/lib/clock";
import { currentPerson, getPeople } from "@/shared/lib/people";
import { useTenant } from "@/shared/tenancy/tenant-context";
import { Button } from "@/shared/ui/button";
import { Drawer } from "@/shared/ui/drawer";
import { Field, Input } from "@/shared/ui/field";
import {
  FormCheckbox,
  FormDateField,
  FormNumberField,
  FormSelect,
} from "@/shared/ui/form-fields";
import { projectOptions } from "../data";
import type { TimeEntry } from "../model/types";

const entrySchema = z.object({
  person: z.string().min(1, "Pick a team member"),
  project: z.string().min(1, "Pick a project"),
  task: z.string().trim().min(3, "Describe the work done"),
  date: z.string().min(1, "Pick a date"),
  hours: z.number().min(0.25, "Log at least 0.25 hours").max(24, "Maximum 24 hours per day"),
  billable: z.boolean(),
});

type EntryFormValues = z.infer<typeof entrySchema>;

interface EntryDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (entry: TimeEntry) => void;
}

/** Side drawer form for logging a new timesheet entry. */
export function EntryDrawer({ open, onOpenChange, onSave }: EntryDrawerProps) {
  const tenantId = useTenant().id;
  const people = getPeople(tenantId).map((person) => ({
    value: person.id,
    label: person.name,
  }));
  const projects = projectOptions[tenantId].map((project) => ({
    value: project,
    label: project,
  }));

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EntryFormValues>({
    resolver: zodResolver(entrySchema),
    defaultValues: {
      person: currentPerson.id,
      project: projects[0]?.value ?? "General",
      task: "",
      date: format(sampleNow(), "yyyy-MM-dd"),
      hours: 2,
      billable: true,
    },
  });

  const submit = handleSubmit((values) => {
    onSave({
      id: `ts-${crypto.randomUUID()}`,
      ...values,
      status: "draft",
    });
    reset();
    onOpenChange(false);
  });

  return (
    <Drawer open={open} onOpenChange={onOpenChange} title="Log hours">
      <form onSubmit={submit} className="flex flex-1 flex-col gap-4 p-6">
        <FormSelect
          control={control}
          name="person"
          label="Person"
          required
          options={people}
        />
        <FormSelect
          control={control}
          name="project"
          label="Project"
          required
          options={projects}
        />
        <Field label="Work description" required error={errors.task?.message}>
          <Input {...register("task")} placeholder="Review migration tests" />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormDateField control={control} name="date" label="Date" required />
          <FormNumberField
            control={control}
            name="hours"
            label="Hours"
            min={0.25}
            steppers
            required
          />
        </div>
        <FormCheckbox
          control={control}
          name="billable"
          label="Billable to client"
        />
        <div className="mt-auto flex justify-end gap-2 border-t border-line pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Save entry
          </Button>
        </div>
      </form>
    </Drawer>
  );
}
