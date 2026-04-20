// based on Gregory’s Cadars css only slide show system, thanks infinitely
// https://codepen.io/cadars/pen/GRMopvj

import { Image } from "@11ty/eleventy-img";
import slugify from "slugify";

export default function (eleventyConfig) {
  // create the image for the block
  eleventyConfig.addAsyncShortcode("velourSliderImage", async (src, alt) => {
    //check if the url is external
    let imgSrcUrl = !src.startsWith("http") ? `./static/images/${src}` : src;

    // lets create the images
    let metadata = await Image(imgSrcUrl, {
      widths: [600],
      formats: ["jpeg"],
      outputDir: "./public/images",
      urlPath: "/images/",
    });

    let data = metadata.jpeg[metadata.jpeg.length - 1];

    let output = `<a id="#${slugify(src)}" href="#${slugify(src)}">
<figure id="${slugify(src)}">
        <img src="${data.url}" width="${data.width}" height="${
          data.height
        }" alt="${alt}" loading="lazy" decoding="async">
      </figure>
</a>`;

    return output;
  });

  eleventyConfig.addPairedShortcode("velour-slider", (content) => {
    let output = `<div class="velour-slideshow">${content}<p class="empty"><p></div>`;
    return output;
  });
}
