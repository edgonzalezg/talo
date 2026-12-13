"use client";

import { BorderBeam, type BorderBeamColorVariant } from "border-beam";
import { useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { useOptionalTenant } from "@/shared/tenancy/tenant-context";
import { defaultTheme } from "@/shared/theme/generated/registry";
import { getLook, usePreferences } from "@/shared/theme/preferences";
import { useColorScheme } from "@/shared/theme/use-color-scheme";

const variantByAccent: Record<string, BorderBeamColorVariant> = {
  indigo: "ocean",
  moss: "forest",
  teal: "ice",
  orange: "sunset",
  synergy: "ocean",
  obsidian: "ocean",
  slate: "ocean",
  carbon: "forest",
  meridian: "sunset",
  harbor: "ice",
  ink: "mono",
};

interface BeamProps {
  active?: boolean;
  /** Light that travels the whole border, only its bottom, or breathes. */
  shape?: "border" | "line" | "breathe";
  className?: string;
  /** One element with its own border and background. */
  children: ReactNode;
}

const sizes = { border: "md", line: "line", breathe: "pulse-inner" } as const;

/** Light around the one thing of a page that is alive; use it at most once. */
export function Beam({
  active = true,
  shape = "border",
  className,
  children,
}: BeamProps) {
  const tenant = useOptionalTenant();
  const still = useReducedMotion();
  const scheme = useColorScheme();
  const preferences = usePreferences();
  const look = tenant && getLook(preferences, tenant.id);

  return (
    <BorderBeam
      active={active && !still}
      size={sizes[shape]}
      colorVariant={
        variantByAccent[look?.overrides.accent ?? look?.theme ?? defaultTheme]
      }
      theme={scheme}
      strength={0.8}
      className={className}
    >
      {children}
    </BorderBeam>
  );
}
