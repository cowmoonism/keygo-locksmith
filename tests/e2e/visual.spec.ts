import { expect, test } from "@playwright/test";
import { mockTurnstile } from "./helpers";

async function settleImages(page: import("@playwright/test").Page) {
  await page.locator("img").evaluateAll(async (images) => {
    for (const image of images) {
      image.scrollIntoView({ block: "center" });
      await (image as HTMLImageElement).decode().catch(() => undefined);
    }
    window.scrollTo(0, 0);
  });
}

test("homepage visual baseline", async ({ page, isMobile }) => {
  await page.goto("/");
  await settleImages(page);
  await expect(page).toHaveScreenshot(isMobile ? "home-mobile.png" : "home-desktop.png", { fullPage: true });
});

test("open mobile menu visual baseline", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Mobile baseline only");
  await page.goto("/");
  await settleImages(page);
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page).toHaveScreenshot("home-menu-open-mobile.png", { fullPage: true });
});

test("lead form idle and validation baselines", async ({ page, isMobile }) => {
  test.skip(isMobile, "Desktop form baseline only");
  await mockTurnstile(page);
  await page.goto("/contact");
  await settleImages(page);
  const form = page.locator(".contact-form");
  await expect(form).toHaveScreenshot("lead-form-idle.png");
  await page.getByRole("button", { name: "Request service" }).click();
  await expect(form).toHaveScreenshot("lead-form-validation.png");
});

test("legal page visual baseline", async ({ page, isMobile }) => {
  test.skip(isMobile, "Desktop legal baseline only");
  await page.goto("/privacy-policy");
  await settleImages(page);
  await expect(page).toHaveScreenshot("privacy-desktop.png", { fullPage: true });
});

test("service and city page visual baselines", async ({ page, isMobile }) => {
  test.skip(isMobile, "Desktop content baselines only");
  await page.goto("/services/car-lockout");
  await settleImages(page);
  await expect(page).toHaveScreenshot("service-car-lockout-desktop.png", { fullPage: true });
  await page.goto("/service-areas/everett");
  await settleImages(page);
  await expect(page).toHaveScreenshot("city-everett-desktop.png", { fullPage: true });
});

test("terms and 404 visual baselines", async ({ page, isMobile }) => {
  test.skip(isMobile, "Desktop content baselines only");
  await page.goto("/terms-of-use");
  await settleImages(page);
  await expect(page).toHaveScreenshot("terms-desktop.png", { fullPage: true });
  await page.goto("/visual-regression-missing-page");
  await expect(page).toHaveScreenshot("404-desktop.png", { fullPage: true });
});
