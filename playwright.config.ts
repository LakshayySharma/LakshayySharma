import { defineConfig } from "@playwright/test";

export default defineConfig({
  testMatch: "portfolio.spec.ts",
  use: { channel: process.env.CHROME_CHANNEL || undefined },
  webServer: process.env.PORTFOLIO_URL
    ? undefined
    : { command: "npm run start", url: "http://localhost:3000" },
});
