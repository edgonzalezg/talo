"use client";

import { useLayoutEffect } from "react";
import { useTenant } from "@/shared/tenancy/tenant-context";
import { applyAppearance } from "./apply-preferences";
import { getLook, type Preferences, usePreferences } from "./preferences";

/** Keeps the `<html>` attributes in step with the look of the open workspace. */
export function PreferencesSync() {
  const { id } = useTenant();

  useLayoutEffect(() => {
    const apply = (preferences: Preferences) =>
      applyAppearance({ ...preferences, ...getLook(preferences, id) });
    apply(usePreferences.getState());
    return usePreferences.subscribe(apply);
  }, [id]);

  return null;
}
