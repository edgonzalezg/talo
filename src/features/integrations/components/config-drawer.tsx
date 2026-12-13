"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/shared/ui/button";
import { Drawer } from "@/shared/ui/drawer";
import { Field, Input } from "@/shared/ui/field";
import type { IntegrationItem } from "../model/types";

const configSchema = z.object({
  endpoint: z.string().trim().url("Enter a valid https endpoint URL"),
});

type ConfigValues = z.infer<typeof configSchema>;

interface ConfigDrawerProps {
  item: IntegrationItem | null;
  onClose: () => void;
  onSave: (id: string, endpoint: string) => void;
}

/** Drawer to edit an integration's webhook destination URL. */
export function ConfigDrawer({ item, onClose, onSave }: ConfigDrawerProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ConfigValues>({
    resolver: zodResolver(configSchema),
    defaultValues: { endpoint: item?.endpoint ?? "" },
  });

  useEffect(() => {
    if (item) reset({ endpoint: item.endpoint });
  }, [item, reset]);

  const submit = handleSubmit((values) => {
    if (!item) return;
    onSave(item.id, values.endpoint);
    onClose();
  });

  return (
    <Drawer
      open={Boolean(item)}
      onOpenChange={(open) => !open && onClose()}
      title={item ? `Configure ${item.name}` : "Configure integration"}
    >
      {item && (
        <form onSubmit={submit} className="flex flex-1 flex-col gap-4 p-6">
          <p className="text-sm text-ink-subtle">{item.description}</p>
          <Field
            label="Webhook endpoint"
            hint="Signed with your workspace secret on every delivery."
            required
            error={errors.endpoint?.message}
          >
            <Input {...register("endpoint")} />
          </Field>
          <div className="mt-auto flex justify-end gap-2 border-t border-line pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Save endpoint
            </Button>
          </div>
        </form>
      )}
    </Drawer>
  );
}
