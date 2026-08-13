import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const [sourceUrl, outputPath] = process.argv.slice(2);
if (!sourceUrl || !outputPath) {
  throw new Error("Usage: node scripts/measure-homepage-parity.mjs <url> <output-json>");
}

const browser = await chromium.launch({ headless: true });
const result = { capturedAt: new Date().toISOString(), source: sourceUrl, viewports: {} };

try {
  for (const viewport of [
    { width: 390, height: 844 },
    { width: 1440, height: 1000 },
  ]) {
    const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
    await page.goto(sourceUrl, { waitUntil: "load", timeout: 60_000 });
    await page.evaluate(async () => {
      await document.fonts.ready;
      await new Promise((resolve) => setTimeout(resolve, 1_500));
    });
    result.viewports[viewport.width] = await page.evaluate(() => {
      const rect = (selector) => {
        const element = document.querySelector(selector);
        if (!element) return null;
        const box = element.getBoundingClientRect();
        return Object.fromEntries(
          Object.entries({ x: box.x, y: box.y, width: box.width, height: box.height }).map(([key, value]) => [
            key,
            Number(value.toFixed(2)),
          ]),
        );
      };
      const style = (selector) => {
        const element = document.querySelector(selector);
        if (!element) return null;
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
          paddingLeft: computed.paddingLeft,
          paddingRight: computed.paddingRight,
          paddingTop: computed.paddingTop,
        };
      };
      return {
        counts: {
          badges: document.querySelectorAll(".home-page .hero-badges > .badge").length,
          cases: document.querySelectorAll("#cases .case-card").length,
          cityTags: document.querySelectorAll("#coverage .city-tag").length,
          nav: document.querySelectorAll("#primary-navigation .nav-list a").length,
          serviceCards: document.querySelectorAll("#services .service-box").length,
        },
        documentHeight: document.documentElement.scrollHeight,
        rects: {
          header: rect(".header"),
          logo: rect(".logo-img"),
          hero: rect(".home-page .hero"),
          heroContent: rect(".home-page .hero-content"),
          h1: rect(".home-page .hero-title"),
          ctaRow: rect(".home-page .hero-actions"),
          badges: rect(".home-page .hero-badges"),
          servicesHeading: rect("#services .section-heading"),
          serviceCards: Array.from(document.querySelectorAll("#services .service-box"), (element) => {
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
    await page.close();
  }
} finally {
  await browser.close();
}

await mkdir(path.dirname(outputPath), { recursive: true });
await writeFile(outputPath, `${JSON.stringify(result, null, 2)}\n`, "utf8");
console.log(`Wrote ${outputPath}.`);
