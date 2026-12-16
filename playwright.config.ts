import { defineConfig, devices } from "@playwright/test";

const baseURL = "http://127.0.0.1:3199";

export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.ts",
  use: { baseURL },
  webServer: { command: "npm start -- --hostname 127.0.0.1 --port 3199", url: baseURL },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "phone", use: { ...devices["iPhone 13"], colorScheme: "dark" } },
  ],
});
