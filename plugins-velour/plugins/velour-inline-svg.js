// based on Brette DeWoody’s post, thanks infinitely
// https://medium.com/@brettdewoody/inlining-svgs-in-eleventy-cffb1114e7b
//

import Image from "@11ty/eleventy-img";

import { parseHTML } from "linkedom";
import fs from "fs";

export default async function (eleventyConfig, options = {}) {
  eleventyConfig.addAsyncShortcode("rendersvg", async (src, alt, sizes) => {
    let metadata = await Image(src, {
      formats: ["svg"],
      dryRun: true,
    });
    return metadata.svg[0].buffer.toString();
  });
  // eleventyConfig.addTransform("inlinesvg", async function(content) {
  // })
}
