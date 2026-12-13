import { defineMain } from "@storybook/nextjs-vite/node";
import tailwindcss from "@tailwindcss/vite";

export default defineMain({
  stories: ["../../src/**/*.stories.@(ts|tsx)"],
  addons: [
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
    "@storybook/addon-vitest",
  ],
  framework: "@storybook/nextjs-vite",
  staticDirs: ["../../public"],
  viteFinal: (config) => ({
    ...config,
    plugins: [...(config.plugins ?? []), tailwindcss()],
    optimizeDeps: {
      ...config.optimizeDeps,
      include: [
        ...(config.optimizeDeps?.include ?? []),
        "@base-ui/react/accordion",
        "@base-ui/react/alert-dialog",
        "@base-ui/react/button",
        "@base-ui/react/meter",
        "@base-ui/react/preview-card",
        "@base-ui/react/progress",
        "@base-ui/react/slider",
        "@base-ui/react/switch",
        "@base-ui/react/toggle",
        "@base-ui/react/toggle-group",
        "@base-ui/react/toolbar",
        "@base-ui/react/tooltip",
        "@phosphor-icons/react",
        "class-variance-authority",
        "clsx",
        "motion/react",
        "overlayscrollbars-react",
        "streamdown",
        "tailwind-merge",
      ],
    },
  }),
});
