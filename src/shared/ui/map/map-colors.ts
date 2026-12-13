const tokens = {
  land: "--ds-color-surface",
  green: "--ds-color-sunken",
  water: "--ds-color-active",
  line: "--ds-color-line",
  border: "--ds-color-line-control",
  label: "--ds-color-ink-subtle",
  accent: "--ds-color-accent-mark",
} as const;

export type MapColors = Record<keyof typeof tokens, string>;

/** Reads the theme as plain RGB, because the map cannot parse every CSS color. */
export function readMapColors(): MapColors {
  const probe = document.createElement("span");
  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  document.body.append(probe);

  const entries = Object.entries(tokens).map(([name, token]) => {
    probe.style.color = `var(${token})`;
    if (!context) return [name, "rgb(128, 128, 128)"];
    context.fillStyle = getComputedStyle(probe).color;
    context.fillRect(0, 0, 1, 1);
    const [red, green, blue] = context.getImageData(0, 0, 1, 1).data;
    return [name, `rgb(${red}, ${green}, ${blue})`];
  });

  probe.remove();
  return Object.fromEntries(entries) as MapColors;
}

/** Calls back when the theme or the color scheme changes; returns the cleanup. */
export function onThemeChange(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributeFilter: ["data-theme", "data-scheme"],
  });
  const scheme = matchMedia("(prefers-color-scheme: dark)");
  scheme.addEventListener("change", callback);
  return () => {
    observer.disconnect();
    scheme.removeEventListener("change", callback);
  };
}
