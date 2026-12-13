"use client";

import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { useTenant } from "@/shared/tenancy/tenant-context";
import { themes } from "@/shared/theme/generated/registry";
import { getLook, usePreferences } from "@/shared/theme/preferences";
import { ThemeSpecimen } from "./theme-specimen";

/** Picks a complete visual design; each choice previews itself. */
export function ThemePicker() {
  const { id: tenantId } = useTenant();
  const theme = usePreferences((state) => getLook(state, tenantId).theme);
  const setTheme = usePreferences((state) => state.setTheme);

  return (
    <RadioGroup
      aria-label="Theme"
      value={theme}
      onValueChange={(next) => setTheme(tenantId, next)}
      className="grid gap-5 sm:grid-cols-2"
    >
      {themes.map(({ id, name, description }) => (
        <Radio.Root
          key={id}
          value={id}
          className="group flex cursor-pointer flex-col gap-3 text-start"
        >
          <div className="overflow-hidden rounded-md border border-line outline-2 outline-offset-2 outline-transparent transition-colors duration-150 group-hover:border-line-control group-data-checked:outline-accent-mark">
            <ThemeSpecimen theme={id} />
          </div>
          <span className="text-sm">
            <span className="block font-medium">{name}</span>
            <span className="text-ink-subtle">{description}</span>
          </span>
        </Radio.Root>
      ))}
    </RadioGroup>
  );
}
