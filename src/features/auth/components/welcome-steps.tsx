"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { usePreferences } from "@/shared/theme/preferences";
import {
  defaultTheme,
  type ThemeId,
  themes,
} from "@/shared/theme/generated/registry";
import { Button } from "@/shared/ui/button";
import { Field, Input, Textarea } from "@/shared/ui/field";
import { RadioCards } from "@/shared/ui/radio-cards";
import { toAddress, workspaceSchema } from "../model/schemas";
import { AuthCard } from "./auth-card";

const steps = [
  {
    title: "Name your workspace",
    description: "Usually the name of your company or team.",
  },
  {
    title: "Pick a look",
    description: "Everyone starts with it. You can change every detail later.",
  },
  {
    title: "Bring your team",
    description: "One email per line. You can also do this later.",
  },
] as const;

const themeChoices = themes.map(({ id, name, description }) => ({
  value: id,
  label: name,
  description,
}));

/** First run: name, look and people of a new workspace. */
export function WelcomeSteps() {
  const router = useRouter();
  const setTheme = usePreferences((state) => state.setTheme);
  const [step, setStep] = useState(0);
  const [theme, chooseTheme] = useState<ThemeId>(defaultTheme);
  const { register, handleSubmit, setValue, formState } = useForm({
    resolver: zodResolver(workspaceSchema),
    defaultValues: { name: "", address: "" },
  });
  const { errors, dirtyFields } = formState;
  const { title, description } = steps[step];

  const preview = (next: ThemeId) => {
    chooseTheme(next);
    document.documentElement.dataset.theme = next;
  };

  // The sample has fixed workspaces, so the new one opens as the first of them.
  const finish = () => {
    setTheme("northfold", theme);
    router.push("/northfold");
  };

  return (
    <AuthCard
      title={title}
      description={description}
      className="max-w-md"
      footer={`Step ${step + 1} of ${steps.length}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -16 }}
          transition={{ duration: 0.16 }}
        >
          {step === 0 && (
            <form
              noValidate
              onSubmit={handleSubmit(() => setStep(1))}
              className="grid gap-5"
            >
              <Field label="Name" error={errors.name?.message}>
                <Input
                  autoComplete="organization"
                  {...register("name", {
                    // Follows the name until the address is edited by hand.
                    onChange: ({ target }) =>
                      !dirtyFields.address &&
                      setValue("address", toAddress(target.value)),
                  })}
                />
              </Field>
              <Field
                label="Address"
                hint="Your team opens northfold.example/ followed by this."
                error={errors.address?.message}
              >
                <Input autoComplete="off" spellCheck={false} {...register("address")} />
              </Field>
              <Button type="submit" variant="primary">
                Next
              </Button>
            </form>
          )}
          {step === 1 && (
            <div className="grid gap-5">
              <RadioCards
                label="Look"
                value={theme}
                onValueChange={preview}
                options={themeChoices}
              />
              <div className="flex gap-2">
                <Button onClick={() => setStep(0)}>Back</Button>
                <Button variant="primary" className="flex-1" onClick={() => setStep(2)}>
                  Next
                </Button>
              </div>
            </div>
          )}
          {step === 2 && (
            <div className="grid gap-5">
              <Field label="Emails">
                <Textarea placeholder="name@company.com" rows={4} />
              </Field>
              <div className="flex gap-2">
                <Button onClick={() => setStep(1)}>Back</Button>
                <Button variant="primary" className="flex-1" onClick={finish}>
                  Open the workspace
                </Button>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </AuthCard>
  );
}
