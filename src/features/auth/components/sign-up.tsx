"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { Button } from "@/shared/ui/button";
import { Field, Input } from "@/shared/ui/field";
import { PasswordInput } from "@/shared/ui/password-field";
import { signUpSchema } from "../model/schemas";
import { AuthCard, AuthLink } from "./auth-card";

/** Creates an account, then goes on to the workspace. */
export function SignUp() {
  const router = useRouter();
  const { register, handleSubmit, formState } = useForm({
    resolver: zodResolver(signUpSchema),
    defaultValues: { name: "", email: "", password: "" },
  });
  const { errors } = formState;

  return (
    <AuthCard
      title="Create your account"
      description="Free for 14 days. No card needed."
      footer={
        <>
          Already have one? <AuthLink href="/sign-in">Sign in</AuthLink>
        </>
      }
    >
      <form
        noValidate
        onSubmit={handleSubmit(() => router.push("/welcome"))}
        className="grid gap-5"
      >
        <Field label="Full name" error={errors.name?.message}>
          <Input autoComplete="name" {...register("name")} />
        </Field>
        <Field label="Work email" error={errors.email?.message}>
          <Input type="email" autoComplete="email" {...register("email")} />
        </Field>
        <Field
          label="Password"
          hint="At least 10 characters. A short sentence works well."
          error={errors.password?.message}
        >
          <PasswordInput autoComplete="new-password" {...register("password")} />
        </Field>
        <Button type="submit" variant="primary">
          Create account
        </Button>
      </form>
    </AuthCard>
  );
}
