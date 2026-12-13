"use client";

import { useRouter } from "next/navigation";
import { type SubmitEvent, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/shared/ui/button";
import { OtpField } from "@/shared/ui/otp-field";
import { AuthCard, AuthLink } from "./auth-card";

const LENGTH = 6;

/** Second step of signing in: the code of the authenticator app. */
export function VerifyCode() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [invalid, setInvalid] = useState(false);

  const submit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (code.length === LENGTH) router.push("/workspaces");
    else setInvalid(true);
  };

  return (
    <AuthCard
      title="Enter your code"
      description="Open your authenticator app and type the six digits."
      footer={<AuthLink href="/sign-in">Back to sign in</AuthLink>}
    >
      <form onSubmit={submit} className="grid gap-5">
        <div className="grid gap-1.5">
          <label htmlFor="code" className="text-sm font-medium">
            Code
          </label>
          <OtpField
            id="code"
            length={LENGTH}
            value={code}
            invalid={invalid}
            describedBy="code-message"
            onValueChange={(value) => {
              setCode(value);
              setInvalid(false);
            }}
          />
          <p
            id="code-message"
            role="status"
            className={invalid ? "animate-nudge text-xs text-danger-ink" : "sr-only"}
          >
            {invalid ? "The code has six digits." : ""}
          </p>
        </div>
        <Button type="submit" variant="primary">
          Go on
        </Button>
        <Button
          variant="ghost"
          onClick={() => toast("A new code is on its way to your phone")}
        >
          Text me a code instead
        </Button>
      </form>
    </AuthCard>
  );
}
