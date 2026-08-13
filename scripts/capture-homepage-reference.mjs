import { mkdir } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const [sourceUrl, outputDirectory] = process.argv.slice(2);
if (!sourceUrl || !outputDirectory) {
  throw new Error("Usage: node scripts/capture-homepage-reference.mjs <url> <output-directory>");
}

const captures = [
  { width: 320, height: 720 },
  { width: 390, height: 844 },
  { width: 768, height: 900 },
  { width: 1024, height: 900 },
  { width: 1440, height: 1000 },
  { width: 1920, height: 1080 },
];

await mkdir(outputDirectory, { recursive: true });
const browser = await chromium.launch({ headless: true });

try {
  for (const viewport of captures) {
    const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
    await page.route("https://challenges.cloudflare.com/turnstile/v0/api.js**", (route) =>
      route.fulfill({
        contentType: "application/javascript",
        body: `window.turnstile={render:function(container,options){var compact=options.size==='compact';container.innerHTML='<div data-testid="turnstile-ready" data-size="'+options.size+'" style="box-sizing:border-box;width:'+(compact?'150px':'100%')+';min-width:'+(compact?'150px':'300px')+';height:'+(compact?'140px':'65px')+';display:flex;align-items:center">Security check complete</div>';setTimeout(function(){options.callback('capture-turnstile-token')},0);return 'capture-widget'},reset:function(){},remove:function(){}};`,
      }),
    );
    await page.goto(sourceUrl, { waitUntil: "load", timeout: 60_000 });
    await page.evaluate(async () => {
      await document.fonts.ready;
      for (const image of document.images) image.scrollIntoView({ block: "center" });
      await Promise.all(Array.from(document.images, (image) => image.decode().catch(() => undefined)));
      await new Promise((resolve) => setTimeout(resolve, 500));
    });
    // Warm lazy image responses first, then reload at scroll position zero so
    // sticky/fixed elements are captured in their initial compositor state.
    await page.reload({ waitUntil: "load", timeout: 60_000 });
    await page.evaluate(async () => {
      await document.fonts.ready;
      document.documentElement.style.scrollBehavior = "auto";
      for (let y = 0; y < document.documentElement.scrollHeight; y += window.innerHeight * 0.75) {
        window.scrollTo(0, y);
        await new Promise((resolve) => setTimeout(resolve, 60));
      }
      window.scrollTo(0, 0);
      await new Promise((resolve) => setTimeout(resolve, 250));
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    });
    const outputPath = path.join(outputDirectory, `home-${viewport.width}.png`);
    await page.screenshot({ path: outputPath, fullPage: true, animations: "disabled" });
    console.log(
      JSON.stringify({
        outputPath,
        viewport,
        documentHeight: await page.evaluate(() => document.documentElement.scrollHeight),
      }),
    );
    await page.close();
  }
} finally {
  await browser.close();
}
