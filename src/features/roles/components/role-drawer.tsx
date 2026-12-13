"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/shared/ui/button";
import { Drawer } from "@/shared/ui/drawer";
import { Field, Input, Textarea } from "@/shared/ui/field";
import type { RoleDefinition } from "../model/types";

const roleSchema = z.object({
  name: z.string().trim().min(2, "Enter a role name"),
  description: z.string().trim().min(6, "Explain what this role can do"),
});

type RoleValues = z.infer<typeof roleSchema>;

interface RoleDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (role: RoleDefinition) => void;
}

/** Side form that creates a role which can only read work at first. */
export function RoleDrawer({ open, onOpenChange, onSave }: RoleDrawerProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RoleValues>({
    resolver: zodResolver(roleSchema),
    defaultValues: { name: "", description: "" },
  });

  const submit = handleSubmit((values) => {
    onSave({
      ...values,
      id: `role-${crypto.randomUUID()}`,
      members: 0,
      builtIn: false,
      permissions: ["work.read"],
    });
    reset();
    onOpenChange(false);
  });

  return (
    <Drawer open={open} onOpenChange={onOpenChange} title="New role">
      <form onSubmit={submit} className="flex flex-1 flex-col gap-4 p-6">
        <Field label="Role name" required error={errors.name?.message}>
          <Input {...register("name")} placeholder="Finance auditor" />
        </Field>
        <Field label="Description" required error={errors.description?.message}>
          <Textarea
            {...register("description")}
            placeholder="Reads invoices and expenses."
          />
        </Field>
        <div className="mt-auto flex justify-end gap-2 border-t border-line pt-4">
          <Button type="button" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Create role
          </Button>
        </div>
      </form>
    </Drawer>
  );
}
