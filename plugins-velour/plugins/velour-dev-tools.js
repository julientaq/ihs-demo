import { inspect } from "util";

export default function (eleventyConfig) {
  eleventyConfig.addFilter(
    "debug",
    (content) => `<pre>${inspect(content)}</pre>`,
  );
}
