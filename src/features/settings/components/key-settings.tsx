"use client";

import { CopyIcon, PlusIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { formatDate } from "@/shared/lib/format";
import { useTenant } from "@/shared/tenancy/tenant-context";
import { canManage } from "@/shared/tenancy/tenants";
import { Button } from "@/shared/ui/button";
import { ConfirmDialog } from "@/shared/ui/confirm-dialog";
import { Dialog, DialogActions } from "@/shared/ui/dialog";
import { Field, Input } from "@/shared/ui/field";
import { IconButton } from "@/shared/ui/icon-button";
import { useApiKeys } from "../model/key-store";
import { SettingsRow } from "./settings-row";

/** Names a key, then shows its full text one single time. */
function NewKeyForm({ onClose }: { onClose: () => void }) {
  const create = useApiKeys((state) => state.create);
  const [secret, setSecret] = useState<string | null>(null);
  const { register, handleSubmit, formState } = useForm({
    defaultValues: { name: "" },
  });

  if (secret) {
    return (
      <div className="grid gap-4">
        <div className="flex items-center gap-2">
          <code className="min-w-0 flex-1 truncate rounded-md bg-sunken px-3 py-2 font-mono text-sm">
            {secret}
          </code>
          <IconButton
            label="Copy key"
            variant="outline"
            onClick={() => {
              void navigator.clipboard.writeText(secret);
              toast("Key copied");
            }}
          >
            <CopyIcon size={16} />
          </IconButton>
        </div>
        <p className="text-sm text-ink-subtle">
          Keep it somewhere safe. It is not shown again. This is a sample and
          opens nothing.
        </p>
        <DialogActions>
          <Button variant="primary" onClick={onClose}>
            I saved it
          </Button>
        </DialogActions>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(({ name }) => setSecret(create(name.trim())))}
    >
      <Field
        label="Name"
        hint="Say which program uses it."
        error={formState.errors.name?.message}
      >
        <Input
          autoComplete="off"
          {...register("name", {
            validate: (name) => name.trim() !== "" || "Give the key a name.",
          })}
        />
      </Field>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button type="submit" variant="primary">
          Create key
        </Button>
      </DialogActions>
    </form>
  );
}

/** Keys that let other programs read and write the workspace. */
export function KeySettings() {
  const { name: workspace, role } = useTenant();
  const { keys, revoke } = useApiKeys();
  const [creating, setCreating] = useState(false);
  const allowed = canManage(role);

  return (
    <SettingsRow
      title="API keys"
      description={`Programs use them to read and write ${workspace}. Give each program its own.`}
    >
      {keys.length > 0 ? (
        <ul className="mb-4 border-y border-line">
          {keys.map(({ id, name, ending, created, lastUsed }) => (
            <li
              key={id}
              className="flex min-h-16 items-center justify-between gap-4 border-b border-line-faint py-2 text-sm last:border-b-0"
            >
              <div className="min-w-0">
                <p className="truncate font-medium">
                  {name}{" "}
                  <span className="font-mono font-normal text-ink-subtle">
                    …{ending}
                  </span>
                </p>
                <p className="truncate text-ink-subtle">
                  Created {formatDate(created)},{" "}
                  {lastUsed ? `last used ${formatDate(lastUsed)}` : "not used yet"}
                </p>
              </div>
              {allowed && (
                <ConfirmDialog
                  trigger={
                    <Button size="sm" aria-label={`Revoke ${name}`}>
                      Revoke
                    </Button>
                  }
                  title={`Revoke ${name}?`}
                  description="The program that uses it stops working right away. You cannot bring the key back."
                  confirmLabel="Revoke key"
                  onConfirm={() => revoke(id)}
                />
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mb-4 text-sm text-ink-subtle">No program has a key yet.</p>
      )}
      {allowed ? (
        <Button onClick={() => setCreating(true)}>
          <PlusIcon size={16} aria-hidden />
          New key
        </Button>
      ) : (
        <p className="text-sm">Only owners and admins can create keys.</p>
      )}
      <Dialog open={creating} onOpenChange={setCreating} title="New key">
        <NewKeyForm onClose={() => setCreating(false)} />
      </Dialog>
    </SettingsRow>
  );
}
