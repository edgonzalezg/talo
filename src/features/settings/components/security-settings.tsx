"use client";

import { formatDistance, parseISO } from "date-fns";
import Link from "next/link";
import { toast } from "sonner";
import { sampleNow } from "@/shared/lib/clock";
import { Button } from "@/shared/ui/button";
import { buttonVariants } from "@/shared/ui/button-variants";
import { ConfirmDialog } from "@/shared/ui/confirm-dialog";
import { Status } from "@/shared/ui/status";
import { Switch } from "@/shared/ui/switch";
import { useAccount } from "../model/account-store";
import { SettingsRow } from "./settings-row";

/** Password, second step and the devices that are signed in. */
export function SecuritySettings() {
  const { sessions, secondStep, setSecondStep, endSession, endOtherSessions } =
    useAccount();

  return (
    <>
      <SettingsRow title="Password" description="Last changed on June 3, 2026.">
        <Link href="/reset-password" className={buttonVariants()}>
          Change password
        </Link>
      </SettingsRow>
      <SettingsRow
        title="Second step"
        description="Asks for a code of your authenticator app after the password."
      >
        <label className="flex items-center gap-3 text-sm">
          <Switch checked={secondStep} onCheckedChange={setSecondStep} />
          Ask for a code on new devices
        </label>
        {!secondStep && (
          <p className="mt-3 animate-appear text-sm text-warning-ink">
            Anyone with your password can now sign in.
          </p>
        )}
      </SettingsRow>
      <SettingsRow
        title="Devices"
        description="Sign out of any that you do not recognize, then change your password."
      >
        <ul className="border-y border-line">
          {sessions.map(({ id, device, place, lastSeen, current }) => (
            <li
              key={id}
              className="flex min-h-16 items-center justify-between gap-4 border-b border-line-faint py-2 text-sm last:border-b-0"
            >
              <div className="min-w-0">
                <p className="truncate font-medium">{device}</p>
                <p className="truncate text-ink-subtle">
                  {place}
                  {!current &&
                    `, ${formatDistance(parseISO(lastSeen), sampleNow(), { addSuffix: true })}`}
                </p>
              </div>
              {current ? (
                <Status tone="success">This device</Status>
              ) : (
                <Button
                  size="sm"
                  aria-label={`Sign out of ${device}`}
                  onClick={() => {
                    endSession(id);
                    toast(`Signed out of ${device}`);
                  }}
                >
                  Sign out
                </Button>
              )}
            </li>
          ))}
        </ul>
        {sessions.length > 1 && (
          <div className="mt-4">
            <ConfirmDialog
              trigger={<Button>Sign out everywhere else</Button>}
              title="Sign out of the other devices?"
              description="They will need your password and a code to come back. Work that is not saved there is lost."
              confirmLabel="Sign out"
              onConfirm={endOtherSessions}
            />
          </div>
        )}
      </SettingsRow>
    </>
  );
}
