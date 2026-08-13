import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { business } from "@/content/business";
import { cities, draftCities, publishedCities } from "@/content/cities";
import { services } from "@/content/services";
import sitemap from "@/app/sitemap";
import { businessGraph, canonicalUrl } from "@/lib/seo";

const deprecatedPhone = "(206) 410-4130";
const privateStreetAddress = "9009 W MALL DR APT 2411";

async function readSourceTree(relativeDirectory: string): Promise<string> {
  const directory = path.join(process.cwd(), relativeDirectory);
  const entries = await readdir(directory, { withFileTypes: true });
  const contents = await Promise.all(
    entries.map(async (entry) => {
      const relativePath = path.join(relativeDirectory, entry.name);
      if (entry.isDirectory()) return readSourceTree(relativePath);
      if (!/\.(?:ts|tsx|js|jsx|json|css|html|txt|xml|svg)$/.test(entry.name)) return "";
      return readFile(path.join(process.cwd(), relativePath), "utf8");
    }),
  );
  return contents.join("\n");
}

describe("business source of truth", () => {
  it("uses the confirmed primary and WhatsApp numbers", () => {
    expect(business.phone).toMatchObject({ display: "(206) 746-8980", e164: "+12067468980", href: "tel:+12067468980" });
    expect(business.whatsapp).toMatchObject({
      display: "(206) 746-8990",
      e164: "+12067468990",
      href: "https://wa.me/12067468990",
    });
    expect(business.phone.e164).not.toBe(business.whatsapp.e164);
    expect(business.phone.href).toBe(`tel:${business.phone.e164}`);
    expect(business.whatsapp.href).toBe(`https://wa.me/${business.whatsapp.e164.slice(1)}`);
    expect(business.phone.href).not.toContain(business.whatsapp.e164.slice(1));
    expect(business.whatsapp.href).not.toContain(business.phone.e164.slice(1));
  });

  it("contains no deprecated phone in deployable application source", async () => {
    const source = await Promise.all(["app", "components", "content", "lib", "public"].map(readSourceTree));
    expect(source.join("\n")).not.toContain(deprecatedPhone);
  });

  it("keeps the archived browser script from delivering or retaining lead PII", async () => {
    const legacyScript = await readFile(path.join(process.cwd(), "js", "script.js"), "utf8");
    expect(legacyScript).not.toContain("form.submit()");
    expect(legacyScript).not.toContain("formSubmissions");
    expect(legacyScript).not.toMatch(/1FAIpQL[A-Za-z0-9_-]+/);
  });

  it("does not expose a private address in public source or business schema", async () => {
    expect(business.isPublicStorefront).toBe(false);
    const publicSource = await Promise.all(["app", "components", "content", "lib", "public"].map(readSourceTree));
    expect(publicSource.join("\n")).not.toContain(privateStreetAddress);
    const schema = JSON.stringify(businessGraph());
    expect(schema).not.toContain("streetAddress");
    expect(schema).not.toContain(privateStreetAddress);
  });

  it("derives structured opening hours from the same source", () => {
    const schema = JSON.stringify(businessGraph());
    expect(schema).toContain(`\"opens\":\"${business.hours.opens}\"`);
    expect(schema).toContain(`\"closes\":\"${business.hours.closes}\"`);
    expect(business.hours.display).toContain("midnight");
  });
});

describe("content inventory", () => {
  it("contains the 19 confirmed cities with explicit publication states", () => {
    expect(cities).toHaveLength(19);
    expect(publishedCities).toHaveLength(7);
    expect(draftCities).toHaveLength(12);
    expect(new Set(cities.map((city) => city.slug)).size).toBe(cities.length);
    expect(draftCities.every((city) => !city.indexable)).toBe(true);
  });

  it("contains every required service exactly once", () => {
    expect(services).toHaveLength(16);
    expect(new Set(services.map((service) => service.slug)).size).toBe(services.length);
    expect(services.map((service) => service.slug)).toEqual(
      expect.arrayContaining(["automotive-locksmith", "all-keys-lost", "residential-locksmith"]),
    );
  });

  it("publishes only indexable cities in the sitemap", () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(new Set(urls).size).toBe(urls.length);
    for (const city of publishedCities) expect(urls).toContain(canonicalUrl(`/service-areas/${city.slug}`));
    for (const city of draftCities) expect(urls).not.toContain(canonicalUrl(`/service-areas/${city.slug}`));
  });
});
