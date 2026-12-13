import { defineConfig, devices } from "@playwright/test";

const PORT = 3211;
const visualTests = /visual\.spec\.ts/;
const mobileTests = /mobile\.spec\.ts/;

export default defineConfig({
  testDir: "../src/__tests__/e2e/specs",
  outputDir: "../test-results",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : [["list"], ["html", { open: "never", outputFolder: "../playwright-report" }]],
  expect: { toHaveScreenshot: { animations: "disabled", maxDiffPixels: 80 } },
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "desktop",
      testIgnore: [visualTests, mobileTests],
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "mobile",
      testMatch: mobileTests,
      use: { ...devices["Pixel 7"] },
    },
    {
      name: "visual",
      testMatch: visualTests,
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1440, height: 900 },
        contextOptions: { reducedMotion: "reduce" },
      },
    },
  ],
  webServer: {
    command: `pnpm build && pnpm start -p ${PORT}`,
    cwd: "..",
    url: `http://localhost:${PORT}`,
    // Tests never call a real model, even when the machine has a key.
    env: { ANTHROPIC_API_KEY: "" },
    reuseExistingServer: !process.env.CI,
    timeout: 240_000,
  },
});
