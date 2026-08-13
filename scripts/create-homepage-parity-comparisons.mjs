import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const productionDirectory = path.join(root, "tests", "visual-parity", "before", "production");
const implementationDirectory = path.join(root, "tests", "visual-parity", "after", "implementation");
const comparisonDirectory = path.join(root, "tests", "visual-parity", "comparison");
const captures = [
  { file: "hero-1440.png", label: "Homepage header and hero — 1440px" },
  { file: "services-1440.png", label: "Services section — 1440px" },
  { file: "coverage-1440.png", label: "Coverage section — 1440px" },
  { file: "menu-open-390.png", label: "Open mobile menu — 390px" },
];
const labelHeight = 52;
const gutter = 16;

await mkdir(comparisonDirectory, { recursive: true });

for (const capture of captures) {
  const productionPath = path.join(productionDirectory, capture.file);
  const implementationPath = path.join(implementationDirectory, capture.file);
  const [productionMetadata, implementationMetadata] = await Promise.all([
    sharp(productionPath).metadata(),
    sharp(implementationPath).metadata(),
  ]);

  if (
    !productionMetadata.width ||
    !productionMetadata.height ||
    !implementationMetadata.width ||
    !implementationMetadata.height
  ) {
    throw new Error(`Could not read screenshot dimensions for ${capture.file}.`);
  }

  const canvasWidth = productionMetadata.width + gutter + implementationMetadata.width;
  const canvasHeight = labelHeight + Math.max(productionMetadata.height, implementationMetadata.height);
  const label = Buffer.from(`
    <svg width="${canvasWidth}" height="${labelHeight}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#0f172a"/>
      <text x="16" y="34" fill="#ffffff" font-family="Arial, sans-serif" font-size="20" font-weight="700">
        Production reference: ${capture.label}
      </text>
      <text x="${productionMetadata.width + gutter + 16}" y="34" fill="#ffffff" font-family="Arial, sans-serif" font-size="20" font-weight="700">
        Restored Next.js implementation: ${capture.label}
      </text>
    </svg>
  `);

  await sharp({
    create: {
      width: canvasWidth,
      height: canvasHeight,
      channels: 3,
      background: "#e2e8f0",
    },
  })
    .composite([
      { input: label, left: 0, top: 0 },
      { input: productionPath, left: 0, top: labelHeight },
      { input: implementationPath, left: productionMetadata.width + gutter, top: labelHeight },
    ])
    .png({ compressionLevel: 9 })
    .toFile(path.join(comparisonDirectory, capture.file.replace(".png", "-side-by-side.png")));
}

console.log(`Created ${captures.length} homepage parity comparisons in ${comparisonDirectory}.`);
