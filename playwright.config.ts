import { defineConfig, devices } from "@playwright/test";

const PORT = 3100;

/**
 * End-to-end tests. Run `pnpm build` first, then `pnpm test:e2e`.
 * A fresh production server is started for each run with the demo form in
 * dry-run mode (nothing is sent, no keys needed).
 */
export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: false,
  workers: 1,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        // Locally use the installed Chrome; CI installs Playwright's Chromium.
        ...(process.env.CI ? {} : { channel: "chrome" }),
      },
    },
  ],
  webServer: {
    command: `pnpm start -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: false,
    timeout: 60_000,
    env: { CONTACT_DELIVERY: "dry-run", NEXT_TELEMETRY_DISABLED: "1" },
  },
});
