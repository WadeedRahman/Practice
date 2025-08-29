import { defineConfig } from '@playwright/test';

export default defineConfig({
  timeout: 60000,
  retries: 1,
  use: {
    headless: true,
    baseURL: process.env.BASE_URL || "https://staging.navryt.com",
  },
});
