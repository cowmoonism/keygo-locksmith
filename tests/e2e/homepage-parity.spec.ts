import { expect, test, type Page } from "@playwright/test";
import { cities, draftCities, publishedCities } from "../../content/cities";
import { services } from "../../content/services";
import { workCases } from "../../content/work-cases";
import { mockTurnstile } from "./helpers";

const expectedNavigation = [
  "Services",
  "About",
  "Coverage",
  "Process",
  "What We Do",
  "Cases",
  "Pricing",
  "Contact",
] as const;
const sectionOrder = ["", "services", "about", "coverage", "process", "automotive", "cases", "pricing", "contact"];
const responsiveWidths = [320, 360, 390, 430, 768, 1024, 1280, 1440, 1920];

type Rect = { x: number; y: number; width: number; height: number };

type GeometryReference = {
  width: 390 | 1440;
  height: number;
  referenceClientWidth: number;
  rects: {
    header: Rect;
    logo: Rect;
    hero: Rect;
    heroContent: Rect;
    h1: Rect;
    ctaRow: Rect;
    badges: Rect;
    servicesHeading: Rect;
    serviceCards: readonly Rect[];
    coverage: Rect;
    pricing: Rect;
    contact: Rect;
    footer: Rect;
  };
};

// Manually captured from https://keygolocksmith.com on 2026-08-13. The complete
// capture is immutable in tests/visual-reference/production/measurements.json.
const productionGeometry: readonly GeometryReference[] = [
  {
    width: 390,
    height: 844,
    referenceClientWidth: 390,
    rects: {
      header: { x: 0, y: 0, width: 390, height: 90.59 },
      logo: { x: 24, y: 16, width: 83.48, height: 50 },
      hero: { x: 0, y: 90.59, width: 390, height: 853.14 },
      heroContent: { x: 24, y: 150.59, width: 342, height: 713.14 },
      h1: { x: 24, y: 150.59, width: 342, height: 158.38 },
      ctaRow: { x: 24, y: 488.16, width: 342, height: 127.19 },
      badges: { x: 24, y: 663.34, width: 342, height: 200.39 },
      servicesHeading: { x: 24, y: 1023.73, width: 342, height: 51.19 },
      serviceCards: [
        { x: 24, y: 1090.92, width: 342, height: 364.38 },
        { x: 24, y: 1487.3, width: 342, height: 364.38 },
        { x: 24, y: 1883.67, width: 342, height: 364.38 },
      ],
      coverage: { x: 24, y: 3717.55, width: 342, height: 803.88 },
      pricing: { x: 24, y: 13951.88, width: 342, height: 594.5 },
      contact: { x: 24, y: 14800.77, width: 342, height: 1403.86 },
      footer: { x: 0, y: 16284.63, width: 390, height: 917.42 },
    },
  },
  {
    width: 1440,
    height: 1000,
    referenceClientWidth: 1440,
    rects: {
      header: { x: 0, y: 0, width: 1440, height: 90.59 },
      logo: { x: 144, y: 16, width: 83.48, height: 50 },
      hero: { x: 0, y: 90.59, width: 1440, height: 702.77 },
      heroContent: { x: 144, y: 150.59, width: 700, height: 562.77 },
      h1: { x: 144, y: 150.59, width: 700, height: 246.38 },
      ctaRow: { x: 144, y: 556.97, width: 700, height: 57.59 },
      badges: { x: 144, y: 662.56, width: 700, height: 50.8 },
      servicesHeading: { x: 144, y: 873.36, width: 1152, height: 67.19 },
      serviceCards: [
        { x: 144, y: 956.55, width: 362.66, height: 364.38 },
        { x: 538.66, y: 956.55, width: 362.67, height: 364.38 },
        { x: 933.33, y: 956.55, width: 362.66, height: 364.38 },
      ],
      coverage: { x: 144, y: 2524.86, width: 1152, height: 339.95 },
      pricing: { x: 370, y: 7599.56, width: 700, height: 524.13 },
      contact: { x: 144, y: 8378.08, width: 1152, height: 822.33 },
      footer: { x: 0, y: 9280.41, width: 1440, height: 561.13 },
    },
  },
] as const;

function adaptReferenceRect(rect: Rect, reference: GeometryReference, clientWidth: number): Rect {
  const delta = clientWidth - reference.referenceClientWidth;
  if (delta === 0) return rect;

  if (rect.x === 0 && rect.width === reference.referenceClientWidth) {
    return { ...rect, width: rect.width + delta };
  }

  if (reference.width === 390 && rect.x === 24 && rect.width === 327) {
    return { ...rect, width: rect.width + delta };
  }

  if (reference.width === 1440 && rect.x > 0) {
    return { ...rect, x: rect.x + delta / 2 };
  }

  return rect;
}

function expectRectNear(
  actual: Rect,
  expected: Rect,
  label: string,
  keys: readonly (keyof Rect)[] = ["x", "y", "width", "height"],
  tolerance = 1,
) {
  for (const key of keys) {
    expect.soft(Math.abs(actual[key] - expected[key]), `${label} ${key}`).toBeLessThanOrEqual(tolerance);
  }
}

async function collectGeometry(page: Page) {
  return page.evaluate(() => {
    const rect = (selector: string) => {
      const element = document.querySelector(selector);
      if (!element) throw new Error(`Missing geometry selector: ${selector}`);
      const box = element.getBoundingClientRect();
      return { x: box.x, y: box.y, width: box.width, height: box.height };
    };
    const style = (selector: string) => {
      const element = document.querySelector(selector);
      if (!element) throw new Error(`Missing style selector: ${selector}`);
      const computed = getComputedStyle(element);
      return {
        backgroundColor: computed.backgroundColor,
        border: computed.border,
        borderRadius: computed.borderRadius,
        color: computed.color,
        fontFamily: computed.fontFamily,
        fontSize: computed.fontSize,
        fontWeight: computed.fontWeight,
        height: computed.height,
        lineHeight: computed.lineHeight,
        maxWidth: computed.maxWidth,
        paddingBottom: computed.paddingBottom,
        paddingTop: computed.paddingTop,
      };
    };

    return {
      clientWidth: document.documentElement.clientWidth,
      rects: {
        header: rect(".header"),
        logo: rect(".logo-img"),
        hero: rect(".home-page .hero"),
        heroContent: rect(".home-page .hero-content"),
        h1: rect(".home-page .hero-title"),
        ctaRow: rect(".home-page .hero-actions"),
        badges: rect(".home-page .hero-badges"),
        servicesHeading: rect("#services .section-heading"),
        serviceCards: Array.from(document.querySelectorAll("#services .service-box")).map((element) => {
          const box = element.getBoundingClientRect();
          return { x: box.x, y: box.y, width: box.width, height: box.height };
        }),
        coverage: rect("#coverage .coverage-grid"),
        pricing: rect("#pricing .pricing-table"),
        contact: rect("#contact .contact-grid"),
        footer: rect(".footer"),
      },
      styles: {
        body: style("body"),
        header: style(".header"),
        hero: style(".home-page .hero"),
        h1: style(".home-page .hero-title"),
        heroDescription: style(".home-page .hero-description"),
        primaryButton: style(".home-page .hero-actions .btn-primary"),
        badge: style(".home-page .hero-badges .badge"),
        servicesHeading: style("#services .section-heading"),
        serviceCard: style("#services .service-box"),
        pricing: style("#pricing .pricing-table"),
        footer: style(".footer"),
      },
    };
  });
}

test.describe("production homepage parity", () => {
  test.beforeEach(async ({ page }) => {
    await mockTurnstile(page);
  });

  test("keeps the literal legacy structure and rejects migration-only UI", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator("main > .home-page > section")).toHaveCount(sectionOrder.length);
    expect(
      await page.locator("main > .home-page > section").evaluateAll((sections) => sections.map(({ id }) => id)),
    ).toEqual(sectionOrder);

    const navigation = page.locator("#primary-navigation .nav-list a");
    await expect(navigation).toHaveCount(expectedNavigation.length);
    expect(await navigation.allTextContents()).toEqual(expectedNavigation);

    const heroActions = page.locator(".home-page .hero-actions > a");
    await expect(heroActions).toHaveCount(2);
    await expect(heroActions.nth(0)).toContainText("Call (206) 746-8980");
    await expect(heroActions.nth(0)).toHaveAttribute("href", "tel:+12067468980");
    await expect(heroActions.nth(1)).toContainText("WhatsApp");
    await expect(heroActions.nth(1)).toHaveAttribute("href", "https://wa.me/12067468990");
    await expect(page.locator(".home-page .hero-badges > .badge")).toHaveCount(3);

    const serviceCards = page.locator("#services .services-grid > .service-box");
    await expect(serviceCards).toHaveCount(3);
    expect(await serviceCards.locator("h3").allTextContents()).toEqual(["Automotive", "Residential", "Commercial"]);
    await expect(page.locator("#automotive > .container > .automotive-card-full")).toHaveCount(1);
    await expect(page.locator("#automotive .automotive-content-grid > .automotive-column")).toHaveCount(3);
    await expect(page.locator("#automotive .service-details > .service-detail-card")).toHaveCount(2);
    await expect(page.locator("#automotive .brand-logo-wrapper")).toHaveCount(12);

    await expect(page.locator("#coverage .city-tag")).toHaveCount(cities.length);
    await expect(page.locator("#coverage a.city-tag")).toHaveCount(publishedCities.length);
    await expect(page.locator("#coverage span.city-tag")).toHaveCount(draftCities.length);
    for (const city of draftCities) {
      await expect(page.locator(`#coverage a[href="/service-areas/${city.slug}"]`)).toHaveCount(0);
    }

    const caseImages = page.locator("#cases .case-image img");
    await expect(caseImages).toHaveCount(workCases.length);
    expect(
      await caseImages.evaluateAll((images) =>
        images
          .map((image) => decodeURIComponent(image.getAttribute("src") ?? ""))
          .every((src) => src.includes("/works/")),
      ),
    ).toBe(true);

    await expect(
      page.locator(
        ".hero-grid, .hero-art, .hero-art-ring, #services .eyebrow, #services .service-card, #coverage .location-directory",
      ),
    ).toHaveCount(0);
    for (const forbiddenText of [
      "Mobile locksmith service",
      "Published local guides",
      "Published locations",
      "Explore automotive services",
      "Explore residential services",
      "Explore commercial services",
    ]) {
      await expect(page.getByText(forbiddenText, { exact: true })).toHaveCount(0);
    }
  });

  test("matches production geometry and computed styles at 390px and 1440px", async ({ page, isMobile }) => {
    test.skip(isMobile, "The desktop project runs the two canonical viewport measurements once");

    for (const reference of productionGeometry) {
      await page.setViewportSize({ width: reference.width, height: reference.height });
      await page.goto("/");
      await page.evaluate(async () => document.fonts.ready);
      const actual = await collectGeometry(page);
      const expected = Object.fromEntries(
        Object.entries(reference.rects)
          .filter(([key]) => key !== "serviceCards")
          .map(([key, value]) => [key, adaptReferenceRect(value as Rect, reference, actual.clientWidth)]),
      ) as Omit<GeometryReference["rects"], "serviceCards">;
      const expectedCards = reference.rects.serviceCards.map((rect) =>
        adaptReferenceRect(rect, reference, actual.clientWidth),
      );

      for (const key of [
        "header",
        "logo",
        "hero",
        "heroContent",
        "h1",
        "ctaRow",
        "badges",
        "servicesHeading",
      ] as const) {
        expectRectNear(actual.rects[key], expected[key], `${reference.width}px ${key}`);
      }
      expect(actual.rects.serviceCards).toHaveLength(expectedCards.length);
      actual.rects.serviceCards.forEach((rect, index) =>
        expectRectNear(rect, expectedCards[index]!, `${reference.width}px service card ${index + 1}`),
      );

      if (reference.width === 1440) {
        expectRectNear(actual.rects.coverage, expected.coverage, "1440px coverage", ["x", "width", "height"]);
        // Linux and Windows rasterize the owner-approved About copy one line apart.
        expect
          .soft(Math.abs(actual.rects.coverage.y - expected.coverage.y), "1440px coverage y")
          .toBeLessThanOrEqual(30);
        expectRectNear(actual.rects.footer, expected.footer, "1440px footer", ["x", "width", "height"]);
      } else {
        // Production contains 16 historic cities; the approved content inventory has 19.
        expectRectNear(actual.rects.coverage, expected.coverage, "390px coverage", ["x", "width"]);
        expectRectNear(actual.rects.footer, expected.footer, "390px footer", ["x", "width"]);
      }
      expectRectNear(actual.rects.pricing, expected.pricing, `${reference.width}px pricing`, ["x", "width", "height"]);
      expectRectNear(actual.rects.contact, expected.contact, `${reference.width}px contact`, ["x", "width"]);

      expect(actual.styles.body.fontFamily).toContain("Inter");
      expect(actual.styles.body).toMatchObject({
        backgroundColor: "rgb(250, 251, 252)",
        color: "rgb(30, 41, 59)",
        fontSize: "16px",
        fontWeight: "400",
        lineHeight: "25.6px",
      });
      expect(actual.styles.header.backgroundColor).toBe("rgba(255, 255, 255, 0.95)");
      expect(actual.styles.hero).toMatchObject({ paddingTop: "60px", paddingBottom: "80px" });
      expect(actual.styles.h1).toMatchObject({
        fontSize: reference.width === 390 ? "36px" : "56px",
        fontWeight: "800",
        lineHeight: reference.width === 390 ? "39.6px" : "61.6px",
      });
      expect(actual.styles.heroDescription.color).toBe("rgb(82, 97, 118)");
      expect(actual.styles.primaryButton).toMatchObject({
        backgroundColor: "rgb(21, 128, 61)",
        borderRadius: "10px",
        color: "rgb(255, 255, 255)",
        fontWeight: "600",
        height: reference.width === 390 ? "53.5938px" : "57.5938px",
      });
      expect(actual.styles.badge).toMatchObject({
        backgroundColor: "rgb(255, 255, 255)",
        border: "1px solid rgb(226, 232, 240)",
        borderRadius: "8px",
      });
      expect(actual.styles.servicesHeading).toMatchObject({
        fontSize: reference.width === 390 ? "32px" : "42px",
        fontWeight: "800",
        lineHeight: reference.width === 390 ? "51.2px" : "67.2px",
      });
      expect(actual.styles.serviceCard).toMatchObject({
        backgroundColor: "rgb(250, 251, 252)",
        border: "2px solid rgb(226, 232, 240)",
        borderRadius: "16px",
        paddingTop: "40px",
        paddingBottom: "40px",
      });
      expect(actual.styles.pricing).toMatchObject({
        backgroundColor: "rgb(255, 255, 255)",
        border: "2px solid rgb(226, 232, 240)",
        borderRadius: "16px",
        maxWidth: "700px",
      });
      expect(actual.styles.footer).toMatchObject({
        backgroundColor: "rgb(245, 247, 250)",
        paddingTop: "60px",
        paddingBottom: "32px",
      });
    }
  });

  test("keeps every service destination available without a migration directory", async ({ request }) => {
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
    await expect(menu.locator("a")).toHaveCount(expectedNavigation.length);
    await expect.poll(async () => (await menu.boundingBox())?.y).toBeGreaterThanOrEqual(90);
    const menuBox = await menu.boundingBox();
    expect(menuBox?.y).toBeGreaterThanOrEqual(90);
    expect(menuBox?.y).toBeLessThanOrEqual(92);

    await page.keyboard.press("Escape");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(toggle).toBeFocused();
  });
});
