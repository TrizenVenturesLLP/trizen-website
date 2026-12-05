import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const publicDir = path.join(process.cwd(), "public");
const generatedDir = path.join(publicDir, "generated");
const supportedExtensions = new Set([".jpg", ".jpeg", ".png"]);

async function collectImages(directory) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== "generated" && entry.name !== "certificates") {
        files.push(...(await collectImages(fullPath)));
      }
    } else if (supportedExtensions.has(path.extname(entry.name).toLowerCase())) {
      files.push(fullPath);
    }
  }
  return files;
}

for (const sourcePath of await collectImages(publicDir)) {
  const relativePath = path.relative(publicDir, sourcePath);
  const source = sharp(sourcePath, { failOn: "error" });
  const { width } = await source.metadata();
  if (!width) {
    throw new Error(`Could not read image width: ${relativePath}`);
  }

  const outputBase = path.join(
    generatedDir,
    relativePath.replaceAll("\\", "/").replaceAll("/", path.sep) + ".webp"
  );
  await fs.mkdir(path.dirname(outputBase), { recursive: true });
  await source.clone().webp({ quality: 78, effort: 5 }).toFile(outputBase);

  for (const targetWidth of [480, 960]) {
    if (width <= targetWidth) continue;
    const outputPath = outputBase.replace(/\.webp$/, `-${targetWidth}.webp`);
    await source
      .clone()
      .resize({ width: targetWidth, withoutEnlargement: true })
      .webp({ quality: 78, effort: 5 })
      .toFile(outputPath);
  }
}

const logo = await sharp(path.join(publicDir, "lovable-uploads", "trizen-logo.png"))
  .resize({ width: 840, withoutEnlargement: true })
  .png()
  .toBuffer();
const caption = Buffer.from(
  '<svg width="1200" height="120"><text x="600" y="58" text-anchor="middle" font-family="Arial, sans-serif" font-size="32" font-weight="600" fill="#27233f">Technology solutions for growing businesses</text><text x="600" y="100" text-anchor="middle" font-family="Arial, sans-serif" font-size="19" fill="#5b5870">AI  |  Software  |  Automation  |  Data</text></svg>'
);
const socialImageDir = path.join(generatedDir, "seo");
await fs.mkdir(socialImageDir, { recursive: true });
await sharp({
  create: {
    width: 1200,
    height: 630,
    channels: 3,
    background: "#ffffff",
  },
})
  .composite([
    { input: logo, left: 180, top: 160 },
    { input: caption, left: 0, top: 390 },
  ])
  .jpeg({ quality: 88 })
  .toFile(path.join(socialImageDir, "og-default.jpg"));
