"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { currentPerson } from "@/shared/lib/people";
import { Avatar } from "@/shared/ui/avatar";
import { Button } from "@/shared/ui/button";
import { Field, Input } from "@/shared/ui/field";
import { FormCheckbox } from "@/shared/ui/form-fields";
import { PasswordInput } from "@/shared/ui/password-field";
import { signInSchema } from "../model/schemas";
import { AuthCard, AuthLink } from "./auth-card";

interface SignInProps {
  /** Asks only for the password of the person who was signed in. */
  expired?: boolean;
}

/** Email and password, or just the password after a session ends. */
export function SignIn({ expired = false }: SignInProps) {
  const router = useRouter();
  const { control, register, handleSubmit, formState } = useForm({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: expired ? currentPerson.email : "",
      password: "",
      remember: true,
    },
  });
  const { errors } = formState;

  return (
    <AuthCard
      title={expired ? "Your session ended" : "Sign in"}
      description={
        expired
          ? "You were away for a while. Enter your password to go on where you left off."
          : "Use the email of your work account."
      }
      footer={
        expired ? (
          <AuthLink href="/sign-in">Sign in as someone else</AuthLink>
        ) : (
          <>
            No account yet? <AuthLink href="/sign-up">Create one</AuthLink>
          </>
        )
      }
    >
      <form
        noValidate
        onSubmit={handleSubmit(() =>
          router.push(expired ? "/northfold" : "/verify"),
        )}
        className="grid gap-5"
      >
        {expired ? (
          <div className="flex items-center gap-3">
            <Avatar name={currentPerson.name} size="lg" decorative />
            <div className="min-w-0 text-sm">
              <p className="truncate font-medium">{currentPerson.name}</p>
              <p className="truncate text-ink-subtle">{currentPerson.email}</p>
            </div>
          </div>
        ) : (
          <Field label="Email" error={errors.email?.message}>
            <Input type="email" autoComplete="email" {...register("email")} />
          </Field>
        )}
        <Field label="Password" error={errors.password?.message}>
          <PasswordInput
            autoComplete="current-password"
            {...register("password")}
          />
        </Field>
        <div className="flex items-center justify-between gap-4 text-sm">
          <FormCheckbox control={control} name="remember" label="Stay signed in" />
          <AuthLink href="/forgot-password">Forgot it?</AuthLink>
        </div>
        <Button type="submit" variant="primary">
          {expired ? "Go on" : "Sign in"}
        </Button>
      </form>
    </AuthCard>
  );
}
