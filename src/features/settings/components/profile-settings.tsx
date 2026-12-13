"use client";

import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { currentPerson } from "@/shared/lib/people";
import { Avatar } from "@/shared/ui/avatar";
import { Button } from "@/shared/ui/button";
import { Field, Input, Textarea } from "@/shared/ui/field";
import { FormCombobox } from "@/shared/ui/form-fields";
import { type Profile, useAccount } from "../model/account-store";
import { SettingsRow } from "./settings-row";

const zones = Intl.supportedValuesOf("timeZone").map((zone) => ({
  value: zone,
  label: zone.replaceAll("_", " "),
}));

/** What other people see about the signed-in person. */
export function ProfileSettings() {
  const { profile, saveProfile } = useAccount();
  const { control, register, reset, handleSubmit, formState } =
    useForm<Profile>({ defaultValues: profile });

  const save = (values: Profile) => {
    saveProfile(values);
    reset(values);
    toast("Profile saved");
  };

  return (
    <>
      <SettingsRow
        title="Identity"
        description="Your name and email come from the sign-in of your company."
      >
        <div className="flex items-center gap-4">
          <Avatar name={currentPerson.name} size="lg" decorative />
          <div className="text-sm">
            <p className="font-medium">{currentPerson.name}</p>
            <p className="text-ink-subtle">{currentPerson.email}</p>
          </div>
        </div>
      </SettingsRow>
      <SettingsRow
        title="About you"
        description="Helps people know who to ask, and when you are awake."
      >
        <form onSubmit={handleSubmit(save)} className="grid gap-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Title">
              <Input autoComplete="organization-title" {...register("title")} />
            </Field>
            <Field label="Phone">
              <Input type="tel" autoComplete="tel" {...register("phone")} />
            </Field>
          </div>
          <FormCombobox
            control={control}
            name="zone"
            label="Time zone"
            options={zones}
          />
          <Field label="What you do">
            <Textarea {...register("about")} />
          </Field>
          <div className="flex gap-2">
            <Button type="submit" variant="primary" disabled={!formState.isDirty}>
              Save profile
            </Button>
            {formState.isDirty && (
              <Button variant="ghost" onClick={() => reset()}>
                Undo changes
              </Button>
            )}
          </div>
        </form>
      </SettingsRow>
    </>
  );
}
