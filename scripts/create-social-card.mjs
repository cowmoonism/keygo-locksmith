import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourcePath = path.join(projectRoot, "images", "keygo-social-source.png");
const logoPath = path.join(projectRoot, "public", "images", "logo.webp");
const outputPath = path.join(projectRoot, "public", "images", "keygo-social-card.webp");

const logo = await sharp(logoPath)
  .resize({ width: 360, height: 193, fit: "contain", withoutEnlargement: true })
  .webp({ quality: 92 })
  .toBuffer();

const overlay = Buffer.from(`
  <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="shade" x1="0" x2="1">
        <stop offset="0" stop-color="#06100b" stop-opacity="0.94"/>
        <stop offset="0.52" stop-color="#06100b" stop-opacity="0.48"/>
        <stop offset="1" stop-color="#06100b" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="630" fill="url(#shade)"/>
    <rect x="54" y="76" width="424" height="239" rx="22" fill="#ffffff" fill-opacity="0.96"/>
    <text x="58" y="402" fill="#ffffff" font-family="Arial, sans-serif" font-size="46" font-weight="700">Mobile locksmith service</text>
    <text x="58" y="459" fill="#9bea76" font-family="Arial, sans-serif" font-size="28" font-weight="600">Automotive • Residential • Commercial</text>
    <text x="58" y="527" fill="#ffffff" font-family="Arial, sans-serif" font-size="31" font-weight="700">(206) 746-8980</text>
  </svg>
`);

await sharp(sourcePath)
  .resize(1200, 630, { fit: "cover", position: "centre" })
  .composite([
    { input: overlay, left: 0, top: 0 },
    { input: logo, left: 86, top: 99 },
  ])
  .webp({ quality: 84, effort: 6 })
  .toFile(outputPath);

const metadata = await sharp(outputPath).metadata();
if (metadata.width !== 1200 || metadata.height !== 630) {
  throw new Error(`Unexpected social-card dimensions: ${metadata.width}x${metadata.height}`);
}

console.log(`Created ${path.relative(projectRoot, outputPath)} (${metadata.width}x${metadata.height}).`);
