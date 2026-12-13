"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/shared/ui/button";
import { Field } from "@/shared/ui/field";
import { PasswordInput } from "@/shared/ui/password-field";
import { resetSchema } from "../model/schemas";
import { AuthCard } from "./auth-card";

/** New password, typed twice. */
export function ResetPassword() {
  const router = useRouter();
  const { register, handleSubmit, formState } = useForm({
    resolver: zodResolver(resetSchema),
    defaultValues: { password: "", repeat: "" },
  });
  const { errors } = formState;

  const save = () => {
    toast("Password changed. Sign in with the new one.");
    router.push("/sign-in");
  };

  return (
    <AuthCard
      title="Choose a new password"
      description="You will be signed out on every other device."
    >
      <form noValidate onSubmit={handleSubmit(save)} className="grid gap-5">
        <Field
          label="New password"
          hint="At least 10 characters."
          error={errors.password?.message}
        >
          <PasswordInput autoComplete="new-password" {...register("password")} />
        </Field>
        <Field label="Repeat it" error={errors.repeat?.message}>
          <PasswordInput autoComplete="new-password" {...register("repeat")} />
        </Field>
        <Button type="submit" variant="primary">
          Save password
        </Button>
      </form>
    </AuthCard>
  );
}
