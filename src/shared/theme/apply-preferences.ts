import { tenants } from "@/shared/tenancy/tenants";
import { defaultTheme, themeOptions } from "./generated/registry";
import {
  initialPreferences,
  type Look,
  PREFERENCES_KEY,
  type Preferences,
} from "./preferences";

const optionIds = themeOptions.map(({ id }) => id);
const tenantThemes = Object.fromEntries(
  tenants.map(({ id, theme }) => [id, theme]),
);

/** Look of the open workspace with the settings that all workspaces share. */
export type Appearance = Look & Pick<Preferences, "scheme" | "sidebar">;

/** Mirrors the appearance onto `<html>` as the attributes the CSS reads. */
export function applyAppearance(appearance: Appearance) {
  const { dataset } = document.documentElement;
  dataset.theme = appearance.theme;
  dataset.scheme = appearance.scheme;
  dataset.sidebar = appearance.sidebar;

  for (const id of optionIds) {
    const value = appearance.overrides[id];
    if (value) dataset[id] = value;
    else delete dataset[id];
  }
}

/** Inline script that applies the stored look of the workspace in the address before the first paint. */
export const preferencesScript = `(function(){try{
var d=document.documentElement.dataset,t=location.pathname.split("/")[1];
d.theme=${JSON.stringify(tenantThemes)}[t]||${JSON.stringify(defaultTheme)};
var r=JSON.parse(localStorage.getItem(${JSON.stringify(PREFERENCES_KEY)})||"{}"),s=r.state||{};
d.scheme=s.scheme||${JSON.stringify(initialPreferences.scheme)};
d.sidebar=s.sidebar||${JSON.stringify(initialPreferences.sidebar)};
var l=(s.looks||{})[t];
if(!l)return;
d.theme=l.theme;
${JSON.stringify(optionIds)}.forEach(function(k){if(l.overrides[k])d[k]=l.overrides[k]});
}catch(e){}})()`;
