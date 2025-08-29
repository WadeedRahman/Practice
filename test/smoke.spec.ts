import { test, expect } from "@playwright/test";

test("homepage loads", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Navryt/i);
});

test("login works", async ({ page }) => {
  await page.goto("/login");
  await page.fill('input[name="email"]', process.env.TEST_EMAIL || "test@navryt.com");
  await page.fill('input[name="password"]', process.env.TEST_PASSWORD || "password123");
  await page.click('button[type="submit"]');
  await expect(page).toHaveURL(/dashboard/);
});
