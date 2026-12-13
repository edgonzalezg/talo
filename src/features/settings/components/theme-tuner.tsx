"use client";

import { useTenant } from "@/shared/tenancy/tenant-context";
import { themeOptions } from "@/shared/theme/generated/registry";
import { getLook, usePreferences } from "@/shared/theme/preferences";
import { Button } from "@/shared/ui/button";
import { Segmented } from "@/shared/ui/segmented";

const THEME_VALUE = "theme";

/** Adjusts single traits of the active theme, such as corners or shadows. */
export function ThemeTuner() {
  const { id } = useTenant();
  const preferences = usePreferences();
  const { overrides } = getLook(preferences, id);
  const changed = Object.keys(overrides).length;

  return (
    <div className="flex flex-col">
      {themeOptions.map((group) => (
        <div
          key={group.id}
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-line-faint py-3 first:border-t-0 first:pt-0"
        >
          <p className="text-sm">{group.label}</p>
          <Segmented
            label={group.label}
            value={overrides[group.id] ?? THEME_VALUE}
            onValueChange={(value) =>
              preferences.setOverride(
                id,
                group.id,
                value === THEME_VALUE ? null : value,
              )
            }
            options={[
              { value: THEME_VALUE, label: "Theme" },
              ...group.options,
            ]}
          />
        </div>
      ))}
      <div className="flex min-h-14 items-center justify-between gap-4 border-t border-line-faint pt-3 text-sm text-ink-subtle">
        <p aria-live="polite">
          {changed === 0
            ? "Everything follows the theme."
            : `${changed} ${changed === 1 ? "change" : "changes"} on top of the theme.`}
        </p>
        {changed > 0 && (
          <Button size="sm" onClick={() => preferences.resetOverrides(id)}>
            Undo changes
          </Button>
        )}
      </div>
    </div>
  );
}
