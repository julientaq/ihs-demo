import fs from "node:fs";
import path from "node:path";

export default function contentImagesPlugin(eleventyConfig, options = {}) {
  const {
    contentDir = "src/content",
    sourceDir = "images",
    outputDir = "images",
  } = options;

  function findImageFolders(dir) {
    const results = [];

    for (const entry of fs.readdirSync(dir, {
      withFileTypes: true,
    })) {
      if (!entry.isDirectory()) continue;

      const fullPath = path.join(dir, entry.name);

      if (entry.name === sourceDir) {
        results.push(fullPath);
      } else {
        results.push(...findImageFolders(fullPath));
      }
    }

    return results;
  }

  const absoluteContentDir = path.resolve(contentDir);

  if (!fs.existsSync(absoluteContentDir)) return;

  for (const source of findImageFolders(absoluteContentDir)) {
    const parentFolder = path.basename(path.dirname(source));

    eleventyConfig.addPassthroughCopy({
      [source]: path.join(outputDir, parentFolder),
    });
  }
}
