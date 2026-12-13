import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import { definePreview } from "@storybook/nextjs-vite";
import { useLayoutEffect } from "react";
import "../../src/app/globals.css";
import { TenantProvider } from "../../src/shared/tenancy/tenant-context";
import { applyAppearance } from "../../src/shared/theme/apply-preferences";
import { fontVariables } from "../../src/shared/theme/fonts";
import { defaultTheme, themes } from "../../src/shared/theme/generated/registry";

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  parameters: {
    layout: "padded",
    nextjs: { appDirectory: true },
    a11y: { test: "error" },
  },
  initialGlobals: { theme: defaultTheme, scheme: "light" },
  globalTypes: {
    theme: {
      description: "Visual design",
      toolbar: {
        title: "Theme",
        icon: "paintbrush",
        items: themes.map(({ id, name }) => ({ value: id, title: name })),
        dynamicTitle: true,
      },
    },
    scheme: {
      description: "Color scheme",
      toolbar: {
        title: "Scheme",
        icon: "mirror",
        items: ["light", "dark"],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    function ThemeDecorator(Story, { globals }) {
      const { theme, scheme } = globals;
      useLayoutEffect(() => {
        document.documentElement.classList.add(...fontVariables.split(" "));
        applyAppearance({ theme, scheme, sidebar: "expanded", overrides: {} });
      }, [theme, scheme]);
      return (
        <TenantProvider tenantId="northfold">
          <Story />
        </TenantProvider>
      );
    },
  ],
});
