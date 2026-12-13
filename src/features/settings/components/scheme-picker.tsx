"use client";

import { type ColorScheme, usePreferences } from "@/shared/theme/preferences";
import { Segmented } from "@/shared/ui/segmented";

const schemes: readonly { value: ColorScheme; label: string }[] = [
  { value: "system", label: "System" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

/** Chooses light, dark or whatever the operating system uses. */
export function SchemePicker() {
  const scheme = usePreferences((state) => state.scheme);
  const setScheme = usePreferences((state) => state.setScheme);

  return (
    <Segmented
      label="Color scheme"
      value={scheme}
      onValueChange={setScheme}
      options={schemes}
    />
  );
}
