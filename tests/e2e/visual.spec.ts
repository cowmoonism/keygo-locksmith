import { expect, test } from "@playwright/test";
import { mockTurnstile } from "./helpers";

async function settleVisualState(page: import("@playwright/test").Page) {
  await page.waitForLoadState("networkidle");
  await page.locator("img").evaluateAll(async (images) => {
    for (const image of images) {
      image.scrollIntoView({ block: "center" });
      await (image as HTMLImageElement).decode().catch(() => undefined);
    }
    window.scrollTo(0, 0);
  });

  await page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
  });

  let previousLayout = "";
  let stableSamples = 0;
  await expect
    .poll(
      async () => {
        const layout = await page.evaluate(() => ({
          fontStatus: document.fonts.status,
          height: document.documentElement.scrollHeight,
          incompleteImages: Array.from(document.images).filter((image) => !image.complete).length,
          width: document.documentElement.scrollWidth,
        }));
        const serialized = JSON.stringify(layout);
        stableSamples = serialized === previousLayout ? stableSamples + 1 : 0;
        previousLayout = serialized;
        return { ...layout, stableSamples };
      },
      { intervals: [100, 100, 200, 300], timeout: 5_000 },
    )
    .toMatchObject({ fontStatus: "loaded", incompleteImages: 0, stableSamples: 2 });
}

async function gotoVisualPage(
  page: import("@playwright/test").Page,
  path: string,
  options: { turnstile?: boolean } = {},
) {
  await page.goto(path);
  if (options.turnstile) await page.getByTestId("turnstile-ready").waitFor({ state: "visible" });
  await settleVisualState(page);
}

test.describe("canonical Linux visual regression", () => {
  test.skip(process.platform !== "linux", "Canonical visual baselines are generated and verified on Linux only");

  test.beforeEach(async ({ page }) => {
    await mockTurnstile(page);
  });

  test("homepage visual baseline", async ({ page, isMobile }) => {
    await gotoVisualPage(page, "/", { turnstile: true });
    await expect(page).toHaveScreenshot(isMobile ? "home-mobile.png" : "home-desktop.png", { fullPage: true });
  });

  test("open mobile menu visual baseline", async ({ page, isMobile }) => {
    test.skip(!isMobile, "Mobile baseline only");
    await gotoVisualPage(page, "/", { turnstile: true });
    await page.getByRole("button", { name: "Open menu" }).click();
    await settleVisualState(page);
    await expect(page).toHaveScreenshot("home-menu-open-mobile.png", { fullPage: true });
  });

  test("lead form idle and validation baselines", async ({ page, isMobile }) => {
    test.skip(isMobile, "Desktop form baseline only");
    await gotoVisualPage(page, "/contact", { turnstile: true });
    const form = page.locator(".contact-form");
    await expect(form).toHaveScreenshot("lead-form-idle.png");
    await page.getByRole("button", { name: "Request service" }).click();
    await settleVisualState(page);
    await expect(form).toHaveScreenshot("lead-form-validation.png");
  });

  test("legal page visual baseline", async ({ page, isMobile }) => {
    test.skip(isMobile, "Desktop legal baseline only");
    await gotoVisualPage(page, "/privacy-policy");
    await expect(page).toHaveScreenshot("privacy-desktop.png", { fullPage: true });
  });

  test("service and city page visual baselines", async ({ page, isMobile }) => {
    test.skip(isMobile, "Desktop content baselines only");
    await gotoVisualPage(page, "/services/car-lockout");
    await expect(page).toHaveScreenshot("service-car-lockout-desktop.png", { fullPage: true });
    await gotoVisualPage(page, "/service-areas/everett");
    await expect(page).toHaveScreenshot("city-everett-desktop.png", { fullPage: true });
  });

  test("terms and 404 visual baselines", async ({ page, isMobile }) => {
    test.skip(isMobile, "Desktop content baselines only");
    await gotoVisualPage(page, "/terms-of-use");
    await expect(page).toHaveScreenshot("terms-desktop.png", { fullPage: true });
    await gotoVisualPage(page, "/visual-regression-missing-page");
    await expect(page).toHaveScreenshot("404-desktop.png", { fullPage: true });
  });
});
