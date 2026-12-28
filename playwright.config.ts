import { defineConfig, devices } from "@playwright/test";

const baseURL = "http://localhost:3100";

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  workers: process.env.CI ? 2 : 3,
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  timeout: 60_000, // the accessibility scan alone takes about 15 seconds in Firefox
  reporter: "line",
  use: { baseURL, trace: "retain-on-failure" },
  projects: [
    { name: "chromium", use: devices["Desktop Chrome"] },
    { name: "firefox", use: devices["Desktop Firefox"] },
    { name: "webkit", use: devices["Desktop Safari"] },
    { name: "android", use: devices["Pixel 7"] },
    { name: "iphone", use: devices["iPhone 15"] },
  ],
  // Tests the real production server. Run `npm run build` first.
  webServer: {
    command: "npm start",
    url: `${baseURL}/api/health`,
    reuseExistingServer: !process.env.CI,
    env: {
      PORT: "3100",
      HOSTNAME: "localhost",
      SITE_URL: baseURL,
      MAIL_DRY_RUN: "1",
      MAIL_FROM: "",
      GA_ID: "",
      WHATSAPP_NUMBER: "",
    },
  },
});
