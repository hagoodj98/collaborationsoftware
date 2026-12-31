import { defineConfig, devices } from "@playwright/test";

const baseURL = process.env.E2E_BASE_URL ?? "http://127.0.0.1:3107";

export default defineConfig({
  testDir: "./tests/e2e",
  use: { baseURL, ...devices["Desktop Chrome"] },
  webServer: process.env.E2E_BASE_URL ? undefined : {
    command: process.env.CI
      ? "npm run start -- --hostname 127.0.0.1 --port 3107"
      : "npm run dev -- --hostname 127.0.0.1 --port 3107",
    url: baseURL,
    reuseExistingServer: false,
    timeout: 120_000,
  },
});