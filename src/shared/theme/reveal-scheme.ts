import { flushSync } from "react-dom";
import { type ColorScheme, usePreferences } from "./preferences";

/** Returns the scheme on screen, resolving the system setting. */
export function getVisibleScheme() {
  const { scheme } = usePreferences.getState();
  if (scheme !== "system") return scheme;
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

/** Changes the color scheme, opening it as a circle from `origin` where supported. */
export function revealScheme(scheme: ColorScheme, origin: Element) {
  const apply = () => flushSync(() => usePreferences.getState().setScheme(scheme));
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still || typeof document.startViewTransition !== "function") {
    apply();
    return;
  }

  const { left, top, width, height } = origin.getBoundingClientRect();
  const { style } = document.documentElement;
  style.setProperty("--reveal-x", `${left + width / 2}px`);
  style.setProperty("--reveal-y", `${top + height / 2}px`);

  try {
    document.startViewTransition({ update: apply, types: ["scheme"] });
  } catch {
    apply();
  }
}

/** Flips between light and dark from the control that was pressed. */
export function toggleScheme(origin: Element) {
  revealScheme(getVisibleScheme() === "dark" ? "light" : "dark", origin);
}
