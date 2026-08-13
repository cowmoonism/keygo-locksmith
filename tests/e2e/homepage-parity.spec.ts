import { expect, test } from "@playwright/test";
import { cities, draftCities, publishedCities } from "../../content/cities";
import { primaryNavigation } from "../../content/navigation";
import { services } from "../../content/services";
import { mockTurnstile } from "./helpers";

const sectionOrder = ["", "services", "about", "coverage", "process", "automotive", "cases", "pricing", "contact"];
const responsiveWidths = [320, 360, 390, 430, 768, 1024, 1280, 1440, 1920];

test.describe("production homepage parity", () => {
  test.beforeEach(async ({ page }) => {
    await mockTurnstile(page);
  });

  test("keeps the legacy section, navigation, CTA, city, and service-link structure", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator("main > .home-page > section")).toHaveCount(sectionOrder.length);
    expect(
      await page.locator("main > .home-page > section").evaluateAll((sections) => sections.map(({ id }) => id)),
    ).toEqual(sectionOrder);

    const navigation = page.locator("#primary-navigation .nav-list a");
    await expect(navigation).toHaveCount(primaryNavigation.length);
    expect(await navigation.allTextContents()).toEqual(primaryNavigation.map(({ label }) => label));

    const heroActions = page.locator(".home-page .hero-actions > a");
    await expect(heroActions).toHaveCount(2);
    await expect(heroActions.nth(0)).toContainText("Call (206) 746-8980");
    await expect(heroActions.nth(0)).toHaveAttribute("href", "tel:+12067468980");
    await expect(heroActions.nth(1)).toContainText("WhatsApp");
    await expect(heroActions.nth(1)).toHaveAttribute("href", "https://wa.me/12067468990");

    await expect(page.locator("#services .service-box")).toHaveCount(3);
    await expect(page.locator("#coverage .city-tag")).toHaveCount(cities.length);
    await expect(page.locator("#coverage a.city-tag")).toHaveCount(publishedCities.length);
    for (const city of draftCities) {
      await expect(page.locator(`#coverage a[href="/service-areas/${city.slug}"]`)).toHaveCount(0);
    }

    const linkedServiceSlugs = await page
      .locator('a[href^="/services/"]')
      .evaluateAll((links) =>
        Array.from(
          new Set(links.map((link) => link.getAttribute("href")?.replace("/services/", "")).filter(Boolean)),
        ).sort(),
      );
    expect(linkedServiceSlugs).toEqual(services.map(({ slug }) => slug).sort());
    await expect(page.locator(".hero-art, .home-page .eyebrow")).toHaveCount(0);
  });

  test("matches the measured production desktop geometry and typography", async ({ page, isMobile }) => {
    test.skip(isMobile, "Desktop geometry baseline only");
    await page.goto("/");

    const header = await page.locator(".header").boundingBox();
    const hero = await page.locator(".home-page .hero").boundingBox();
    const heroContent = await page.locator(".home-page .hero-content").boundingBox();
    const serviceCards = await page.locator("#services .service-box").all();
    const titleStyle = await page.locator(".home-page .hero-title").evaluate((element) => {
      const style = getComputedStyle(element);
      return { fontSize: style.fontSize, fontWeight: style.fontWeight, lineHeight: style.lineHeight };
    });

    expect(header?.height).toBeGreaterThanOrEqual(89);
    expect(header?.height).toBeLessThanOrEqual(92);
    expect(hero?.height).toBeGreaterThanOrEqual(701);
    expect(hero?.height).toBeLessThanOrEqual(705);
    expect(heroContent?.width).toBeGreaterThanOrEqual(699);
    expect(heroContent?.width).toBeLessThanOrEqual(701);
    expect(titleStyle).toEqual({ fontSize: "56px", fontWeight: "800", lineHeight: "61.6px" });

    expect(serviceCards).toHaveLength(3);
    for (const card of serviceCards) {
      const box = await card.boundingBox();
      expect(box?.width).toBeGreaterThanOrEqual(362);
      expect(box?.width).toBeLessThanOrEqual(366);
    }
  });

  test("keeps every service destination available", async ({ request }) => {
    for (const service of services) {
      const response = await request.get(`/services/${service.slug}`);
      expect(response.status(), service.slug).toBe(200);
    }
  });

  test("has no horizontal overflow at the required responsive widths", async ({ page, isMobile }) => {
    test.skip(isMobile, "The desktop project runs the complete viewport matrix once");

    for (const width of responsiveWidths) {
      await page.setViewportSize({ width, height: width <= 430 ? 844 : 1000 });
      await page.goto("/");

      const layout = await page.evaluate(() => {
        const clientWidth = document.documentElement.clientWidth;
        return {
          clientWidth,
          scrollWidth: document.documentElement.scrollWidth,
          overflowElements: Array.from(document.querySelectorAll("body *"))
            .filter((element) => !element.closest(".honeypot"))
            .map((element) => {
              const rect = element.getBoundingClientRect();
              return {
                selector: `${element.tagName.toLowerCase()}${element.id ? `#${element.id}` : ""}${
                  element.classList.length ? `.${Array.from(element.classList).join(".")}` : ""
                }`,
                left: rect.left,
                right: rect.right,
              };
            })
            .filter(({ left, right }) => left < -0.5 || right > clientWidth + 0.5)
            .slice(0, 8),
        };
      });
      expect.soft(layout.scrollWidth, `${width}px scroll width`).toBeLessThanOrEqual(layout.clientWidth);
      expect.soft(layout.overflowElements, `${width}px overflow elements`).toEqual([]);
      await expect.soft(page.getByTestId("turnstile-ready"), `${width}px Turnstile`).toBeVisible();
      if (width === 320) {
        await expect
          .soft(page.getByTestId("turnstile-ready"), "320px compact Turnstile")
          .toHaveAttribute("data-size", "compact");
      }
      await expect.soft(page.locator(".header"), `${width}px header`).toBeVisible();
      await expect.soft(page.locator(".home-page .hero"), `${width}px hero`).toBeVisible();
      await expect.soft(page.locator("#services"), `${width}px services`).toBeAttached();
      await expect.soft(page.locator("#contact form"), `${width}px form`).toBeAttached();
      await expect.soft(page.locator(".footer"), `${width}px footer`).toBeAttached();
    }
  });

  test("retains the accessible mobile menu while matching its legacy placement", async ({ page, isMobile }) => {
    test.skip(!isMobile, "Mobile menu baseline only");
    await page.goto("/");

    const toggle = page.locator(".mobile-menu-toggle");
    await toggle.click();
    const menu = page.locator("#primary-navigation");

    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(menu).toBeVisible();
    await expect(menu.locator("a")).toHaveCount(primaryNavigation.length);
    await expect.poll(async () => (await menu.boundingBox())?.y).toBeGreaterThanOrEqual(88);
    const menuBox = await menu.boundingBox();
    expect(menuBox?.y).toBeGreaterThanOrEqual(88);
    expect(menuBox?.y).toBeLessThanOrEqual(91);

    await page.keyboard.press("Escape");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(toggle).toBeFocused();
  });
});
