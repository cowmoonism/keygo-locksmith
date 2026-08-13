import { expect, test } from "@playwright/test";

declare global {
  interface Window {
    __keygoVitals?: { lcp: number; cls: number };
  }
}

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    window.__keygoVitals = { lcp: 0, cls: 0 };
    new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const latest = entries.at(-1);
      if (latest && window.__keygoVitals) window.__keygoVitals.lcp = latest.startTime;
    }).observe({ type: "largest-contentful-paint", buffered: true });
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        const shift = entry as PerformanceEntry & { value?: number; hadRecentInput?: boolean };
        if (!shift.hadRecentInput && window.__keygoVitals) window.__keygoVitals.cls += shift.value ?? 0;
      }
    }).observe({ type: "layout-shift", buffered: true });
  });
});

for (const path of ["/", "/services/car-lockout", "/service-areas/everett"]) {
  test(`${path} stays within lab performance budgets`, async ({ page }) => {
    await page.goto(path, { waitUntil: "load" });
    await page.waitForTimeout(500);
    const metrics = await page.evaluate(() => {
      const resources = performance.getEntriesByType("resource") as PerformanceResourceTiming[];
      const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming;
      const resourceTransferBytes = resources.reduce((total, resource) => total + resource.transferSize, 0);
      return {
        lcp: window.__keygoVitals?.lcp ?? 0,
        cls: window.__keygoVitals?.cls ?? 0,
        domContentLoaded: navigation.domContentLoadedEventEnd,
        documentTransferBytes: navigation.transferSize,
        resourceTransferBytes,
        totalTransferBytes: navigation.transferSize + resourceTransferBytes,
        jsTransferBytes: resources
          .filter((resource) => resource.name.includes(".js"))
          .reduce((total, resource) => total + resource.transferSize, 0),
        requestCount: resources.length,
        thirdParty: resources
          .filter((resource) => new URL(resource.name).origin !== location.origin)
          .map((resource) => resource.name),
      };
    });

    console.info(`[performance] ${path} ${JSON.stringify(metrics)}`);

    expect(metrics.lcp).toBeGreaterThan(0);
    expect(metrics.lcp, path).toBeLessThanOrEqual(2_500);
    expect(metrics.cls, path).toBeLessThanOrEqual(0.1);
    expect(metrics.domContentLoaded, path).toBeLessThanOrEqual(2_500);
    expect(metrics.totalTransferBytes, path).toBeLessThanOrEqual(2_000_000);
    expect(metrics.jsTransferBytes, path).toBeLessThanOrEqual(450_000);
    expect(metrics.requestCount, path).toBeLessThanOrEqual(50);
    expect(
      metrics.thirdParty.every((url) => new URL(url).origin === "https://challenges.cloudflare.com"),
      path,
    ).toBe(true);
    if (path !== "/") expect(metrics.thirdParty, path).toEqual([]);
  });
}
