"use client";

import { ThinkingOrb } from "thinking-orbs";
import { usePreferences } from "@/shared/theme/preferences";

export type OrbActivity = "idle" | "thinking" | "writing";

const states = {
  idle: "breathing",
  thinking: "searching",
  writing: "composing",
} as const;

interface OrbProps {
  activity: OrbActivity;
  size?: 20 | 32 | 64;
}

/** Orb that shows what the assistant is doing, in the colors of the scheme. */
export function Orb({ activity, size = 64 }: OrbProps) {
  const scheme = usePreferences((state) => state.scheme);

  return (
    <span aria-hidden className="inline-flex shrink-0">
      <ThinkingOrb
        state={states[activity]}
        size={size}
        theme={scheme === "system" ? "auto" : scheme}
      />
    </span>
  );
}
