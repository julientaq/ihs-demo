import { Toc } from "./vendors/custom-toc.js";

export default function (eleventyConfig, options = {}) {
  eleventyConfig.addFilter("toc", (content, opts) => {
    const toc = new Toc(content, { ...options, ...opts });
    return toc.html();
  });
}
