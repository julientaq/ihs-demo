import { parseHTML } from "linkedom";

export default function (eleventyConfig, options) {
  eleventyConfig.addFilter("moveIdToParentForNote", function (data) {
    let { document } = parseHTML(data);

    let noteblocks = document.querySelectorAll(".footnotes li");

    noteblocks.forEach((link) => {
      link.id = link.id;
      link.id = `link-${link.id}`;
    });

    return document.toString();
  });

  eleventyConfig.addFilter("footnoteOnly", function (data, page) {
    // get the footnoe of the chapter and change the id to add the page

    let { document } = parseHTML(data);

    let noteblock = document.querySelector(".footnotes");

    if (!noteblock) return "";

    noteblock.querySelectorAll("li").forEach((link) => {
      link.id = `${page}_${link.id}`;
    });

    return noteblock.innerHTML;
  });
}
