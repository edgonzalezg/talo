import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getTenant, type TenantId } from "@/shared/tenancy/tenants";
import type { ThemeId, ThemeOptionId } from "./generated/registry";

export type ColorScheme = "system" | "light" | "dark";
export type SidebarState = "expanded" | "collapsed";

/** Options chosen on top of the theme; a missing key keeps the theme value. */
export type ThemeOverrides = Partial<Record<ThemeOptionId, string>>;

/** Design of one workspace. */
export interface Look {
  theme: ThemeId;
  overrides: ThemeOverrides;
}

/** Interface settings kept in this browser. */
export interface Preferences {
  scheme: ColorScheme;
  sidebar: SidebarState;
  /** Looks that differ from the design the workspace opens with. */
  looks: Partial<Record<TenantId, Look>>;
}

interface PreferencesStore extends Preferences {
  /** Applies a theme and drops the overrides, so it shows as designed. */
  setTheme: (tenantId: TenantId, theme: ThemeId) => void;
  setScheme: (scheme: ColorScheme) => void;
  setOverride: (
    tenantId: TenantId,
    option: ThemeOptionId,
    value: string | null,
  ) => void;
  resetOverrides: (tenantId: TenantId) => void;
  toggleSidebar: () => void;
}

export const PREFERENCES_KEY = "northfold.preferences";

export const initialPreferences: Preferences = {
  scheme: "system",
  sidebar: "expanded",
  looks: {},
};

/** Returns the look of a workspace, or the one it opens with. */
export function getLook({ looks }: Preferences, tenantId: TenantId): Look {
  return looks[tenantId] ?? { theme: getTenant(tenantId).theme, overrides: {} };
}

/** Store for the looks, the color scheme and the sidebar state. */
export const usePreferences = create<PreferencesStore>()(
  persist(
    (set) => {
      const changeLook = (tenantId: TenantId, change: (look: Look) => Look) =>
        set((state) => ({
          looks: { ...state.looks, [tenantId]: change(getLook(state, tenantId)) },
        }));

      return {
        ...initialPreferences,
        setTheme: (tenantId, theme) =>
          changeLook(tenantId, () => ({ theme, overrides: {} })),
        setScheme: (scheme) => set({ scheme }),
        setOverride: (tenantId, option, value) =>
          changeLook(tenantId, ({ theme, overrides }) => {
            const next = { ...overrides };
            if (value === null) delete next[option];
            else next[option] = value;
            return { theme, overrides: next };
          }),
        resetOverrides: (tenantId) =>
          changeLook(tenantId, ({ theme }) => ({ theme, overrides: {} })),
        toggleSidebar: () =>
          set(({ sidebar }) => ({
            sidebar: sidebar === "expanded" ? "collapsed" : "expanded",
          })),
      };
    },
    {
      name: PREFERENCES_KEY,
      version: 1,
      partialize: ({ scheme, sidebar, looks }) => ({ scheme, sidebar, looks }),
      // Version 0 kept a single look, from before there were workspaces.
      migrate: (stored) => {
        const { theme, overrides = {}, ...rest } = stored as Partial<Look> &
          Preferences;
        return { ...rest, looks: theme ? { northfold: { theme, overrides } } : {} };
      },
    },
  ),
);
