import { expect, test } from "@playwright/test";
import { mockTurnstile } from "./helpers";

const primaryPages = [
  "/",
  "/services",
  "/services/car-lockout",
  "/service-areas",
  "/service-areas/everett",
  "/how-it-works",
  "/about",
  "/contact",
  "/privacy-policy",
  "/terms-of-use",
];

test.describe("site integrity", () => {
  for (const path of primaryPages) {
    test(`${path} has a single H1, canonical, and current phone`, async ({ page }) => {
      await page.goto(path);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
      await expect(page.locator("body")).not.toContainText("(206) 410-4130");
      await expect(page.locator("body")).not.toContainText("9009 W MALL DR APT 2411");
      await expect(page.locator('a[href="tel:+12067468980"]').first()).toBeVisible();
    });
  }

  test("legacy legal URLs redirect permanently", async ({ request }) => {
    const privacy = await request.get("/privacy-policy.html", { maxRedirects: 0 });
    expect(privacy.status()).toBe(308);
    expect(privacy.headers().location).toBe("/privacy-policy");
  });

  test("sitemap excludes draft cities and includes published routes", async ({ request }) => {
    const response = await request.get("/sitemap.xml");
    const body = await response.text();
    expect(body).toContain("/service-areas/everett");
    expect(body).not.toContain("/service-areas/snohomish");
    expect(body).toContain("/services/access-control");
  });

  test("security headers are present", async ({ request }) => {
    const response = await request.get("/");
    const headers = response.headers();
    expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["permissions-policy"]).toContain("geolocation=()");
  });
});

test.describe("interaction", () => {
  test("mobile menu exposes real routes and closes with Escape", async ({ page, isMobile }) => {
    test.skip(!isMobile, "Mobile interaction only");
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(page.locator(".mobile-menu-toggle")).toHaveAttribute("aria-expanded", "true");
    await expect(
      page.getByLabel("Primary navigation").getByRole("link", { name: "Services", exact: true }),
    ).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
  });

  test("form uses native validation and never shows false success", async ({ page }) => {
    await mockTurnstile(page);
    await page.route("**/api/leads", (route) =>
      route.fulfill({
        status: 503,
        contentType: "application/json",
        body: JSON.stringify({ ok: false, message: "We could not confirm delivery. Please call us instead." }),
      }),
    );
    await page.goto("/contact");
    await page.getByRole("button", { name: "Request service" }).click();
    await expect(page.locator("#lead-service")).toHaveJSProperty("validity.valid", false);

    await page.selectOption("#lead-service", "home");
    await page.fill("#lead-name", "Jane Smith");
    await page.fill("#lead-phone", "+1 206 555 0123");
    await page.fill("#lead-message", "Locked out");
    await page.waitForTimeout(2_050);
    await page.getByRole("button", { name: "Request service" }).click();
    await expect(page.locator(".form-status[role='alert']")).toContainText("could not confirm delivery", {
      ignoreCase: true,
    });
    await expect(page.locator(".form-status.success")).toHaveCount(0);
    await expect(page.locator("#lead-service")).toHaveValue("home");
    await expect(page.locator("#lead-name")).toHaveValue("Jane Smith");
    await expect(page.locator("#lead-phone")).toHaveValue("+1 206 555 0123");
    await expect(page.locator("#lead-message")).toHaveValue("Locked out");
  });

  test("pending state prevents duplicate browser submissions", async ({ page }) => {
    await mockTurnstile(page);
    let requests = 0;
    await page.route("**/api/leads", async (route) => {
      requests += 1;
      await new Promise((resolve) => setTimeout(resolve, 300));
      await route.fulfill({
        status: 201,
        contentType: "application/json",
        body: JSON.stringify({ ok: true, message: "Your request was delivered." }),
      });
    });
    await page.goto("/contact");
    await page.selectOption("#lead-service", "home");
    await page.fill("#lead-name", "Jane Smith");
    await page.fill("#lead-phone", "+1 206 555 0123");
    await page.fill("#lead-message", "Locked out");
    await expect(page.getByTestId("turnstile-ready")).toBeVisible();
    const submit = page.getByRole("button", { name: "Request service" });
    await submit.dblclick();
    await expect(page.locator(".form-status.success")).toContainText("delivered", { ignoreCase: true });
    expect(requests).toBe(1);
    await expect(page.locator("#lead-service")).toHaveValue("");
    await expect(page.locator("#lead-name")).toHaveValue("");
    await expect(page.locator("#lead-phone")).toHaveValue("");
    await expect(page.locator("#lead-message")).toHaveValue("");
  });
});
