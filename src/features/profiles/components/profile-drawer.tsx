"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/shared/ui/button";
import { Drawer } from "@/shared/ui/drawer";
import { Field, Input, Textarea } from "@/shared/ui/field";

const profileSchema = z.object({
  headline: z.string().trim().min(4, "Add a short headline"),
  location: z.string().trim().min(2, "Enter a city and country"),
  website: z.url("Enter a valid address"),
  bio: z.string().trim().min(10, "Write a few words"),
});

type ProfileValues = z.infer<typeof profileSchema>;

interface ProfileDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** What the open profile says now. */
  values: ProfileValues;
  onSave: (values: ProfileValues) => void;
}

/** Side form that edits a public profile. */
export function ProfileDrawer({
  open,
  onOpenChange,
  values,
  onSave,
}: ProfileDrawerProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: values,
  });

  const close = (next: boolean) => {
    if (!next) reset(values);
    onOpenChange(next);
  };

  const submit = handleSubmit((next) => {
    onSave(next);
    reset(next);
    onOpenChange(false);
  });

  return (
    <Drawer open={open} onOpenChange={close} title="Edit profile">
      <form onSubmit={submit} className="flex flex-1 flex-col gap-4 p-6">
        <Field label="Headline" required error={errors.headline?.message}>
          <Input {...register("headline")} />
        </Field>
        <Field label="Location" required error={errors.location?.message}>
          <Input {...register("location")} />
        </Field>
        <Field label="Address" required error={errors.website?.message}>
          <Input {...register("website")} />
        </Field>
        <Field label="About" required error={errors.bio?.message}>
          <Textarea {...register("bio")} />
        </Field>
        <div className="mt-auto flex justify-end gap-2 border-t border-line pt-4">
          <Button type="button" onClick={() => close(false)}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Save profile
          </Button>
        </div>
      </form>
    </Drawer>
  );
}
