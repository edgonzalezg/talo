"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { getPeople } from "@/shared/lib/people";
import { useTenant } from "@/shared/tenancy/tenant-context";
import { Button } from "@/shared/ui/button";
import { Drawer } from "@/shared/ui/drawer";
import { Field, Input, Textarea } from "@/shared/ui/field";
import { FormSelect } from "@/shared/ui/form-fields";
import type { Goal } from "../model/types";

const goalSchema = z.object({
  title: z.string().trim().min(3, "Write a short objective title"),
  summary: z.string().trim().min(6, "Explain what success looks like"),
  owner: z.string().min(1, "Pick an owner"),
  quarter: z.string().trim().min(2, "Enter a period such as Q1 2027"),
  firstResult: z.string().trim().min(3, "Add at least one measurable result"),
  target: z.string().trim().min(1, "Enter a target value"),
});

type GoalFormValues = z.infer<typeof goalSchema>;

interface GoalDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (goal: Goal) => void;
}

/** Side drawer form to define a new workspace objective and key result. */
export function GoalDrawer({ open, onOpenChange, onSave }: GoalDrawerProps) {
  const people = getPeople(useTenant().id);
  const ownerOptions = people.map((person) => ({
    value: person.id,
    label: person.name,
  }));

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<GoalFormValues>({
    resolver: zodResolver(goalSchema),
    defaultValues: {
      title: "",
      summary: "",
      owner: people[0]?.id ?? "maren",
      quarter: "Q1 2027",
      firstResult: "",
      target: "100%",
    },
  });

  const submit = handleSubmit((values) => {
    const id = `goal-${crypto.randomUUID()}`;
    onSave({
      id,
      title: values.title,
      summary: values.summary,
      owner: values.owner,
      quarter: values.quarter,
      status: "on-track",
      stage: 0,
      results: [
        {
          id: `${id}-kr-1`,
          label: values.firstResult,
          progress: 0,
          target: values.target,
        },
      ],
    });
    reset();
    onOpenChange(false);
  });

  return (
    <Drawer open={open} onOpenChange={onOpenChange} title="New goal">
      <form onSubmit={submit} className="flex flex-1 flex-col gap-4 p-6">
        <Field label="Objective" required error={errors.title?.message}>
          <Input
            {...register("title")}
            placeholder="Reduce onboarding setup to one day"
          />
        </Field>
        <Field label="Why it matters" required error={errors.summary?.message}>
          <Textarea
            {...register("summary")}
            placeholder="Describe the outcome this objective delivers."
          />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormSelect
            control={control}
            name="owner"
            label="Owner"
            required
            options={ownerOptions}
          />
          <Field label="Quarter" required error={errors.quarter?.message}>
            <Input {...register("quarter")} placeholder="Q1 2027" />
          </Field>
        </div>
        <Field
          label="First key result"
          required
          error={errors.firstResult?.message}
        >
          <Input
            {...register("firstResult")}
            placeholder="Complete automated migration for 90% of teams"
          />
        </Field>
        <Field label="Target" required error={errors.target?.message}>
          <Input {...register("target")} placeholder="90%" />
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
            Create goal
          </Button>
        </div>
      </form>
    </Drawer>
  );
}
