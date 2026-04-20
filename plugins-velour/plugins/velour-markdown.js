// add filter to have markdownify and inline and set the markdown language for eleventy

import markdownIt from "markdown-it";
import markdownItPandoc from "markdown-it-pandoc";

let options = {
  html: true, // Enable HTML tags in source
  linkify: true,
  breaks: true,
};

// configure the library with options
let md = markdownIt(options).use(markdownItPandoc);

md.core.ruler.after("inline", "debug-links", (state) => {
  state.tokens.forEach((t) => {
    if (t.type === "link_open") {
      console.log("LINK FOUND:", t.attrs);
    }
  });
});

export default function (eleventyConfig, options) {
  // eleventyConfig.setLibrary("md", markdownIt(options));

  eleventyConfig.addFilter("markdownify", function (value) {
    if (!value) return "";
    if (typeof value !== "string") {
      console.log("markdownify is used for this:", value);
      return value;
    }
    return md.render(value);
  });

  eleventyConfig.addFilter("markdownifyInline", function (value) {
    if (!value) return "";
    if (typeof value !== "string") {
      console.log("markdownify is used for this:", value);
      return value;
    }
    return md.renderInline(value);
  });
}
