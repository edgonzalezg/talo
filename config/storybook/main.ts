import { defineMain } from "@storybook/nextjs-vite/node";
import tailwindcss from "@tailwindcss/vite";

export default defineMain({
  stories: ["../../src/**/*.mdx", "../../src/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-a11y", "@storybook/addon-docs", "@storybook/addon-vitest"],
  framework: "@storybook/nextjs-vite",
  staticDirs: ["../../public"],
  viteFinal: (config) => ({
    ...config,
    plugins: [...(config.plugins ?? []), tailwindcss()],
  }),
});
