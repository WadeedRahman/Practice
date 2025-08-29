import { test, expect } from "@playwright/test";

test("website is up", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Navryt/i); // check title contains Navryt
});

test("home page loads correctly", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toBeVisible(); // check if a heading exists
});

test("about page loads correctly", async ({ page }) => {
  await page.goto("/about");
  await expect(page.locator("h1")).toBeVisible(); // check heading
  await expect(page).toHaveURL(/about/);
});
