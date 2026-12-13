"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/shared/ui/button";
import { Field, Input } from "@/shared/ui/field";
import { forgotSchema } from "../model/schemas";
import { AuthCard, AuthLink } from "./auth-card";

/** Asks for the email, then says where the link went. */
export function ForgotPassword() {
  const [sentTo, setSentTo] = useState<string | null>(null);
  const { register, handleSubmit, formState } = useForm({
    resolver: zodResolver(forgotSchema),
    defaultValues: { email: "" },
  });
  const back = <AuthLink href="/sign-in">Back to sign in</AuthLink>;

  if (sentTo) {
    return (
      <AuthCard
        title="Check your email"
        description={
          <>
            If <strong className="font-medium text-ink">{sentTo}</strong> has an
            account, a link is on its way. It works for one hour.
          </>
        }
        footer={back}
      >
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <Button onClick={() => toast("Link sent again")}>Send it again</Button>
          <AuthLink href="/reset-password">Open the link</AuthLink>
        </div>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="Reset your password"
      description="We will email you a link to choose a new one."
      footer={back}
    >
      <form
        noValidate
        onSubmit={handleSubmit(({ email }) => setSentTo(email))}
        className="grid gap-5"
      >
        <Field label="Email" error={formState.errors.email?.message}>
          <Input type="email" autoComplete="email" {...register("email")} />
        </Field>
        <Button type="submit" variant="primary">
          Send link
        </Button>
      </form>
    </AuthCard>
  );
}
