import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();

const jobs = [
  {
    input: "images/logo.jpg",
    output: "public/images/logo.webp",
    width: 536,
    height: 321,
    fit: "contain",
  },
  {
    input: "images/key.png",
    output: "public/images/key.webp",
    width: 240,
    height: 260,
    fit: "contain",
  },
  {
    input: "images/carLogos/ford-logo.png",
    output: "public/images/car-logos/ford-logo.webp",
    width: 320,
    height: 124,
    fit: "contain",
  },
  {
    input: "works/bmw_key.jpeg",
    output: "public/works/bmw-key.webp",
    width: 720,
    height: 960,
    fit: "cover",
  },
  {
    input: "works/rekey.jpeg",
    output: "public/works/rekey.webp",
    width: 960,
    height: 720,
    fit: "cover",
  },
  {
    input: "works/ignition.jpeg",
    output: "public/works/ignition.webp",
    width: 720,
    height: 960,
    fit: "cover",
  },
];

for (const job of jobs) {
  const output = path.join(root, job.output);
  await mkdir(path.dirname(output), { recursive: true });
  await sharp(path.join(root, job.input))
    .rotate()
    .resize({ width: job.width, height: job.height, fit: job.fit, withoutEnlargement: true })
    .webp({ quality: 80, effort: 5 })
    .toFile(output);
}

console.log(`Optimized ${jobs.length} owned image assets.`);
