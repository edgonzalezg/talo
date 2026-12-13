import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const merge = extendTailwindMerge({
  extend: {
    theme: {
      spacing: ["control", "row", "inset"],
      shadow: ["control", "frame", "raised", "dialog"],
      radius: ["frame", "avatar"],
      font: ["display"],
      "font-weight": ["title"],
      tracking: ["title"],
    },
  },
});

/** Joins class names and lets later Tailwind utilities win over earlier ones. */
export function cn(...values: ClassValue[]) {
  return merge(clsx(values));
}
