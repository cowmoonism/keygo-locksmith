import { expect, test } from "@playwright/test";

function sitemapPaths(xml: string): string[] {
  return [...xml.matchAll(/<loc>(https:\/\/keygolocksmith\.com[^<]*)<\/loc>/g)].map(
    (match) => new URL(match[1] ?? "https://keygolocksmith.com/").pathname,
  );
}

const expectNoIndex = process.env.EXPECT_NOINDEX === "true";

test("all sitemap routes are canonical, indexable, unique, linked, and healthy", async ({
  page,
  request,
  isMobile,
}) => {
  test.skip(isMobile, "One complete crawl is sufficient");
  test.setTimeout(90_000);
  const sitemapResponse = await request.get("/sitemap.xml");
  expect(sitemapResponse.status()).toBe(200);
  const paths = sitemapPaths(await sitemapResponse.text());
  expect(paths.length).toBeGreaterThan(20);
  expect(new Set(paths).size).toBe(paths.length);

  const titles = new Set<string>();
  const descriptions = new Set<string>();
  const discoveredLinks = new Set<string>();

  for (const path of paths) {
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(200);
    expect(response?.request().redirectedFrom(), `canonical route redirected: ${path}`).toBeNull();
    await expect(page.locator("h1"), path).toHaveCount(1);
    if (expectNoIndex) await expect(page.locator('meta[name="robots"]'), path).toHaveAttribute("content", /noindex/i);
    else await expect(page.locator('meta[name="robots"]'), path).not.toHaveAttribute("content", /noindex/i);
    await expect(page.locator('link[rel="canonical"]'), path).toHaveAttribute(
      "href",
      `https://keygolocksmith.com${path === "/" ? "" : path}`,
    );

    const title = await page.title();
    const description = await page.locator('meta[name="description"]').getAttribute("content");
    expect(title.length, path).toBeGreaterThan(10);
    expect(description?.length ?? 0, path).toBeGreaterThan(50);
    expect(titles.has(title), `duplicate title: ${title}`).toBe(false);
    expect(descriptions.has(description ?? ""), `duplicate description: ${description}`).toBe(false);
    titles.add(title);
    descriptions.add(description ?? "");

    const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(jsonLd.length, path).toBeGreaterThan(0);
    jsonLd.forEach((value) => expect(() => JSON.parse(value), path).not.toThrow());
    if (/^\/(?:services|service-areas)\/.+/.test(path)) {
      await expect(page.locator('nav[aria-label="Breadcrumb"]'), `${path} breadcrumb`).toHaveCount(1);
    }
    if (path.startsWith("/service-areas/")) {
      const cityName = path
        .split("/")
        .at(-1)!
        .split("-")
        .map((part) => `${part[0]?.toUpperCase()}${part.slice(1)}`)
        .join(" ");
      expect(jsonLd.join("\n"), `${path} areaServed`).toContain(`\"name\":\"${cityName}, Washington\"`);
      expect(jsonLd.join("\n"), `${path} fake address`).not.toContain("streetAddress");
    }

    const mainText = await page.locator("main").innerText();
    expect(mainText, `${path} placeholder copy`).not.toMatch(/\b(?:TODO|TBD|lorem ipsum)\b|\{\{?\s*city\s*\}?\}/i);
    const concealedText = await page
      .locator('[hidden], [aria-hidden="true"], [style*="display: none"], [style*="visibility: hidden"]')
      .allTextContents();
    expect(
      concealedText.filter((value) => value.replace(/\s+/g, " ").trim().length >= 80),
      `${path} concealed keyword-like copy`,
    ).toEqual([]);

    const links = await page
      .locator('a[href^="/"]')
      .evaluateAll((anchors) => anchors.map((anchor) => anchor.getAttribute("href") ?? ""));
    links.forEach((href) => discoveredLinks.add(new URL(href, "https://keygolocksmith.com").pathname));
  }

  for (const path of paths) {
    if (path !== "/") expect(discoveredLinks.has(path), `orphan sitemap path: ${path}`).toBe(true);
  }
});

test("internal links, images, and external new-tab links are safe", async ({ page, request, isMobile }) => {
  test.skip(isMobile, "One complete crawl is sufficient");
  test.setTimeout(90_000);
  const paths = sitemapPaths(await (await request.get("/sitemap.xml")).text());
  const internalLinks = new Set<string>();

  for (const path of paths) {
    await page.goto(path);
    const hrefs = await page
      .locator("a[href]")
      .evaluateAll((anchors) => anchors.map((anchor) => anchor.getAttribute("href") ?? ""));
    for (const href of hrefs) {
      expect(href.startsWith("http://"), `mixed-content link on ${path}: ${href}`).toBe(false);
      if (href.startsWith("/")) internalLinks.add(new URL(href, "https://keygolocksmith.com").pathname);
    }
    const unsafeBlankTargets = await page
      .locator('a[target="_blank"]:not([rel~="noopener"]):not([rel~="noreferrer"])')
      .count();
    expect(unsafeBlankTargets, path).toBe(0);
    const imageSources = await page
      .locator("img")
      .evaluateAll((images) =>
        images.map((image) => (image as HTMLImageElement).currentSrc || (image as HTMLImageElement).src),
      );
    for (const source of imageSources) {
      expect((await request.get(source)).status(), `broken image on ${path}: ${source}`).toBeLessThan(400);
    }
  }

  for (const path of internalLinks) {
    const response = await request.get(path);
    expect(response.status(), `broken internal link: ${path}`).toBeLessThan(400);
  }
});

test("security, caching, private technical files, and error behavior are enforced", async ({ page, request }) => {
  const home = await request.get("/");
  const csp = home.headers()["content-security-policy"] ?? "";
  expect(csp).toContain("frame-ancestors 'none'");
  expect(csp).not.toContain("'unsafe-eval'");
  expect(csp).not.toContain("default-src *");

  for (const path of [
    "/README.md",
    "/package-lock.json",
    "/.env.example",
    "/docs/MIGRATION_AUDIT.md",
    "/.git/config",
  ]) {
    expect((await request.get(path)).status(), path).toBe(404);
  }

  expect((await request.get("/api/leads")).status()).toBe(405);
  const unsupported = await request.post("/api/leads", { headers: { "Content-Type": "text/plain" }, data: "test" });
  expect(unsupported.status()).toBe(415);
  expect(unsupported.headers()["cache-control"]).toBe("no-store");

  await page.goto("/");
  const cssPath = await page.locator('link[rel="stylesheet"]').first().getAttribute("href");
  expect(cssPath).toBeTruthy();
  const css = await request.get(cssPath ?? "");
  expect(css.headers()["cache-control"]).toContain("immutable");
  expect((await request.get(`${cssPath}.map`)).status()).toBe(404);

  const missing = await page.goto("/this-page-does-not-exist");
  expect(missing?.status()).toBe(404);
  await expect(page.locator("h1")).toHaveText("That page is not available");
  const robotsValues = await page
    .locator('meta[name="robots"]')
    .evaluateAll((metas) => metas.map((meta) => meta.getAttribute("content") ?? ""));
  expect(robotsValues.some((value) => /noindex/i.test(value))).toBe(true);
});

test("legacy and alternate-host redirects are permanent and direct", async ({ request, isMobile }) => {
  test.skip(isMobile, "One redirect check is sufficient");

  const wwwResponse = await request.get("/services/car-lockout", {
    headers: { Host: "www.keygolocksmith.com" },
    maxRedirects: 0,
  });
  expect(wwwResponse.status()).toBe(308);
  expect(wwwResponse.headers().location).toBe("https://keygolocksmith.com/services/car-lockout");

  const legalResponse = await request.get("/privacy-policy.html", { maxRedirects: 0 });
  expect(legalResponse.status()).toBe(308);
  expect(legalResponse.headers().location).toBe("/privacy-policy");
});

test("mobile pages avoid horizontal overflow and honor reduced motion", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Mobile-only layout assertion");
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const path of ["/", "/services/car-lockout", "/service-areas/everett", "/contact", "/privacy-policy"]) {
    await page.goto(path);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, path).toBeLessThanOrEqual(1);
  }
  await page.goto("/");
  const transitionDuration = await page
    .locator(".btn")
    .first()
    .evaluate((element) => getComputedStyle(element).transitionDuration);
  expect(Number.parseFloat(transitionDuration)).toBeLessThanOrEqual(0.00002);
});
