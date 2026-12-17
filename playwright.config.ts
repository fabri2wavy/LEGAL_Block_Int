import { defineConfig, devices } from "@playwright/test";
const url = "http://127.0.0.1:3100";
export default defineConfig({
  testDir: "tests/e2e",
  use: { baseURL: url, reducedMotion: "reduce", screenshot: "only-on-failure" },
  timeout: 45000,
  workers: 1,
  reporter: "list",
  webServer: {
    command: "npm run start -- -H 127.0.0.1 -p 3100",
    url,
    reuseExistingServer: false,
    env: {
      RESEND_API_KEY: "",
      MAIL_FROM: "",
      CONTACT_TO: "",
      MEMBERSHIP_TO: "",
      UPSTASH_REDIS_REST_URL: "",
      UPSTASH_REDIS_REST_TOKEN: "",
      RATE_LIMIT_SECRET: "",
    },
  },
  projects: [
    {
      name: "desktop",
      use: {
        ...devices["Desktop Chrome"],
        channel: process.env.CHROME_CHANNEL,
        viewport: { width: 1440, height: 900 },
      },
    },
    { name: "android", use: { ...devices["Pixel 5"], channel: process.env.CHROME_CHANNEL } },
    { name: "iphone", use: { ...devices["iPhone 13"] } },
  ],
});
