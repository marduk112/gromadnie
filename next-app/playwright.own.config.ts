import { defineConfig, devices } from "@playwright/test";

/** OURS: the smoke test of this deployment (`e2e-own/`), beside upstream's `playwright.config.ts`. */
export default defineConfig({
  testDir: "./e2e-own",
  // Under node_modules: nothing to ignore in upstream's .gitignore.
  outputDir: "./node_modules/.cache/e2e-own",
  workers: 1,
  reporter: "line",
  timeout: 60_000,
  use: {
    ...devices["Desktop Chrome"],
    baseURL: "http://localhost:3000",
    screenshot: "only-on-failure",
  },
});
