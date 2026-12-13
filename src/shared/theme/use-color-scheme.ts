import { useSyncExternalStore } from "react";
import { usePreferences } from "./preferences";

const DARK = "(prefers-color-scheme: dark)";

/** Follows the color scheme of the system. */
function onSystemChange(callback: () => void) {
  const query = matchMedia(DARK);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

/** Scheme on screen, with the system choice resolved; light while hydrating. */
export function useColorScheme(): "light" | "dark" {
  const scheme = usePreferences((state) => state.scheme);
  const systemIsDark = useSyncExternalStore(
    onSystemChange,
    () => matchMedia(DARK).matches,
    () => false,
  );
  if (scheme !== "system") return scheme;
  return systemIsDark ? "dark" : "light";
}
