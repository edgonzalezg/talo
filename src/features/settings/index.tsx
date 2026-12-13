import type { ReactNode } from "react";
import { Sheet } from "@/shared/ui/sheet";
import { SchemePicker } from "./components/scheme-picker";
import { SettingsNav } from "./components/settings-nav";
import { SettingsRow } from "./components/settings-row";
import { ThemePicker } from "./components/theme-picker";
import { ThemeTuner } from "./components/theme-tuner";

/** Sheet shared by every settings page, with the links between them. */
export function SettingsFrame({ children }: { children: ReactNode }) {
  return (
    <Sheet>
      <SettingsNav />
      {children}
    </Sheet>
  );
}

/** Appearance settings, saved in this browser. */
export function AppearanceSettings() {
  return (
    <>
      <SettingsRow
        title="Light and dark"
        description="System follows the setting of your device."
      >
        <SchemePicker />
      </SettingsRow>
      <SettingsRow
        title="Theme"
        description="A complete design: color, type, corners, borders, shadows and spacing."
      >
        <ThemePicker />
      </SettingsRow>
      <SettingsRow
        title="Fine-tuning"
        description="Change one trait at a time. Picking another theme clears these."
      >
        <ThemeTuner />
      </SettingsRow>
    </>
  );
}
