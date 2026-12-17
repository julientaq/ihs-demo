// nodes modules
import { EleventyHtmlBasePlugin } from "@11ty/eleventy";
import markdownIt from "markdown-it";
import markdownItPandoc from "markdown-it-pandoc";

// velour modules
import pluginTOC from "./plugins-velour/plugins/velour-toc.js";
import frenchtype from "./plugins-velour/plugins/velour-frenchtype.js";
import velour from "./plugins-velour/velour.js";
import custom from "./plugins-custom/custom.js";

export default function (eleventyConfig) {
  // add base html to every url
  eleventyConfig.addPlugin(EleventyHtmlBasePlugin);

  //velour basic
  eleventyConfig.addPlugin(velour);
  eleventyConfig.addPlugin(custom);

  // set markdown setup
  let options = {
    html: true, // Enable HTML tags in source
    linkify: true, // Autoconvert URL-like text to links
  };

  let markdownLib = markdownIt(options).use(frenchtype).use(markdownItPandoc);

  markdownLib.renderer.rules.footnote_block_open = () => {
    return '<section class="footnotes"><span class="noteClose"><button aria-label="Fermer le pannel des notes"  id="closenotes">×</button></span><ol class="footnotes-list">\n';
  };

  function render_footnote_anchor(tokens, idx, options, env, slf) {
    var id = slf.rules.footnote_anchor_name(tokens, idx, options, env, slf);
    if (tokens[idx].meta.subId > 0) {
      id += ":" + tokens[idx].meta.subId;
    }
    /* ↩ with escape code to prevent display as Apple Emoji on iOS */
    return (
      ' <a href="#fnref' +
      id +
      '" class="footnote-backref" title="Retour"><svg class="icon-retour" viewBox="0 0 103.61 77.17"><path d="m31.38,19.07l6.58,6.45-11.69,11.56-6.72,5.64.13.4,13.03-.81h38.56c9.27,0,17.74-4.7,17.74-15.86s-8.47-15.86-17.74-15.86V1.47c14.92,0,27.68,8.33,27.68,24.99s-12.76,24.99-27.68,24.99h-38.56l-13.03-.81-.13.4,6.72,5.64,11.69,11.56-6.58,6.45L3.57,46.88l27.81-27.81Z"/></svg></a>'
    );
  }

  markdownLib.renderer.rules.footnote_anchor = render_footnote_anchor;

  // set the library to process markdown files
  eleventyConfig.setLibrary("md", markdownLib);

  eleventyConfig.addFilter("replace", function (value, toreplace, replacement) {
    if (!value) {
      return "";
    }
    return value.replace(toreplace, replacement);
  });

  // eleventyConfig.addFilter("markdownify", function(value) {
  //   if (!value) return "";
  //   return markdownLib.render(value);
  // });
  //
  // eleventyConfig.addFilter("markdownifyInline", function(value) {
  //   if (!value) return "";
  //   return markdownLib.renderInline(value);
  // });

  // toc system
  eleventyConfig.addPlugin(pluginTOC);

  //copy static files
  eleventyConfig.addPassthroughCopy({ "static/output": "/" });
  eleventyConfig.addPassthroughCopy({ "static/fonts": "fonts" });
  eleventyConfig.addPassthroughCopy({ "static/js": "js" });
  eleventyConfig.addPassthroughCopy({ "static/images": "images" });
  eleventyConfig.addPassthroughCopy({ "static/epubtemplate": "epub" });

  eleventyConfig.addPassthroughCopy({
    "static/images/epub": "epub/OEBPS/Images",
  });

  // this will be removed
  //check if prod or dev to add the right url
  //ignore epub for now

  // ignore
  if (process.env.ELEVENTYTYPE == "web") {
    console.log("making only web");
    eleventyConfig.ignores.add("/src/content/generators/print/**");
    eleventyConfig.ignores.add("/src/content/generators/epub/**");
  } else if (process.env.ELEVENTYTYPE == "print") {
    console.log("making only print");
    eleventyConfig.ignores.add("/src/content/generators/epub/**");
  } else if (process.env.ELEVENTYTYPE == "epub") {
    console.log("we’re making an epub now");
    eleventyConfig.ignores.add("/src/content/generators/print/**");
  }

  // else if (process.env.ELEVENTY_RUN_MODE == "build") {
  // console.log("build");
  // eleventyConfig.ignores.add("/src/content/print-solo/**");
  // eleventyConfig.ignores.add("/src/content/printonly/**");
  // eleventyConfig.ignores.add("/src/content/utils/folios.njk");
  // eleventyConfig.ignores.add("/src/content/epub/**");
  // eleventyConfig.ignores.add("/src/content/utils/folios.njk");
  // }

  // console.log(eleventyConfig.ignores);

  // eleventyConfig.setQuietMode(true);

  eleventyConfig.setDataFileBaseName("meta");
  // eleventyConfig.setDataFileSuffixes([".11tydata", ""]);

  return {
    // templates engines : njk
    markdownTemplateEngine: "njk",
    // set the directories
    dir: {
      input: "src",
      output: "public",
      includes: "templates",
      data: "content/data",
    },
  };
}
