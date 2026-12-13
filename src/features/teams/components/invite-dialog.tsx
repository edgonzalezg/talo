"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/shared/ui/button";
import { Dialog, DialogActions } from "@/shared/ui/dialog";
import { Field, Input } from "@/shared/ui/field";
import { FormSelect } from "@/shared/ui/form-fields";
import { useTeams } from "../model/store";
import { roles, teams } from "../model/types";

const inviteSchema = z.object({
  email: z.email("Write a full email address, such as ana@company.com."),
  role: z.enum(["admin", "member", "guest"]),
  team: z.enum(teams),
});

type InviteValues = z.infer<typeof inviteSchema>;

const roleOptions = roles.flatMap(({ value, label }) =>
  value === "owner" ? [] : [{ value, label }],
);
const teamOptions = teams.map((team) => ({ value: team, label: team }));

/** Form of the invitation; unmounts with the dialog, so it opens clean. */
function InviteForm({ onDone }: { onDone: () => void }) {
  const members = useTeams((state) => state.members);
  const invite = useTeams((state) => state.invite);
  const {
    control,
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<InviteValues>({
    resolver: zodResolver(inviteSchema),
    defaultValues: { email: "", role: "member", team: "Product" },
  });

  const submit = (values: InviteValues) => {
    const email = values.email.toLowerCase();
    if (members.some((member) => member.email === email)) {
      setError("email", { message: "This person is already in the workspace." });
      return;
    }
    invite({ ...values, email });
    toast(`Invitation added for ${email}`);
    onDone();
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit(submit)}
      className="flex flex-col gap-4"
    >
      <Field label="Email" required error={errors.email?.message}>
        <Input type="email" autoComplete="off" {...register("email")} />
      </Field>
      <div className="grid grid-cols-2 gap-4">
        <FormSelect
          control={control}
          name="role"
          label="Role"
          options={roleOptions}
        />
        <FormSelect
          control={control}
          name="team"
          label="Team"
          options={teamOptions}
        />
      </div>
      <DialogActions>
        <Button onClick={onDone}>Cancel</Button>
        <Button type="submit" variant="primary">
          Invite
        </Button>
      </DialogActions>
    </form>
  );
}

interface InviteDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/** Invites one person by email. */
export function InviteDialog({ open, onOpenChange }: InviteDialogProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title="Invite someone"
      description="Sample workspace: the person is added to the list, no email is sent."
    >
      <InviteForm onDone={() => onOpenChange(false)} />
    </Dialog>
  );
}
