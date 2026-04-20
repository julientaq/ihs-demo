/* all the filters needed to generate an epub from the markdown content */
import markdownIt from "markdown-it";
import markdownItPandoc from "markdown-it-pandoc";

import { parseHTML } from "linkedom";

import htmlmin from "html-minifier-next";
import { serializeToString } from "./vendors/xmlserializer.js";
import { Parser } from "parse5";

import frenchtype from "./velour-frenchtype.js";

let options = {
  html: true, // Enable HTML tags in source
  xhtmlOut: true, //
};

// configure the library with options
let markdownEpub = markdownIt(options).use(frenchtype).use(markdownItPandoc);

export default function (eleventyConfig, options) {
  eleventyConfig.addFilter("markdownifyEpub", function (value) {
    return markdownEpub.render(value);
  });

  eleventyConfig.addFilter("markdownifyEpubInline", function (value) {
    return markdownEpub.renderInline(value);
  });

  eleventyConfig.addTransform("epubing", function (content) {
    if (
      this.outputPath &&
      this.outputPath.includes("epub") &&
      !this.outputPath.includes("TOC.xhtml") &&
      this.outputPath.endsWith("xhtml")
    ) {
      const { document } = parseHTML(content);

      // remove
      document.querySelectorAll(".footnote-backref").forEach((fnlink) => {
        fnlink.innerHTML = "(Retour)";
      });
      // remove the longdesc
      document.querySelectorAll("[longdesc]").forEach((oldid, index) => {
        //remove longdesc, and use aria describedby
        oldid.setAttribute(
          "aria-describedby",
          oldid.getAttribute("longdesc").replace("#", ""),
        );
        oldid.removeAttribute("longdesc");
      });

      document.querySelectorAll(".longdesc").forEach((oldLongDesc) => {
        // long desc should stay here, we’ll change it in the insert fig.
        // console.log(oldLongDesc);
        // move the long desc to the end and hide them
        let newDesc = `<div class="longdesc-wrapper" id="${oldLongDesc.id.replace(
          "#",
          "",
        )}">Description longue: ${oldLongDesc.innerHTML}</div>`;
        if (oldLongDesc.closest("figure")) {
          oldLongDesc.closest("figure").insertAdjacentHTML("afterend", newDesc);
        } else {
          oldLongDesc.insertAdjacentHTML("afterend", newDesc);
        }
        oldLongDesc.remove();
      });

      document.querySelectorAll(".insert-figure-here").forEach((insertLink) => {
        let link = document.createElement("a");
        link.innerHTML = insertLink.innerHTML;
        link.href = `#${insertLink.dataset.id}`;
        insertLink.innerHTML = link.outerHTML;
      });

      // remove the sticky
      document.querySelectorAll(".sticky").forEach((sticky) => {
        sticky.insertAdjacentHTML("afterend", sticky.innerHTML);
        sticky.remove();
      });

      //remove oldid
      document.querySelectorAll("[data-oldid]").forEach((oldid) => {
        oldid.removeAttribute("data-oldid");
      });

      // reset image folder for all images
      document.querySelectorAll("img").forEach((img) => {
        img.removeAttribute("data-deepzoomurl");
        img.removeAttribute("oncontextmenu");
        var filename = img.src.split("/")[img.src.split("/").length - 1];
        img.src = `../Images/${filename}`;
      });

      // remove download links
      document.querySelectorAll(".download-image, .el-id").forEach((item) => {
        item.remove();
      });

      document.querySelectorAll(".technique h4").forEach((el) => {
        el.insertAdjacentHTML(
          "afterend",
          `<h2 class="${el.className}">${el.innerHTML}</h2>`,
        );
        el.remove();
      });

      document.querySelector(".noteClose")?.remove();

      document.querySelectorAll("img").forEach((el) => {});

      //fix inconsistent titles in archives

      document.querySelectorAll(".archives h3").forEach((el) => {
        el.insertAdjacentHTML(
          "afterend",
          `<h2 class="${el.className}">${el.innerHTML}</h2>`,
        );
        el.remove();
      });

      //remove empty h3 in #indexepi

      document.querySelectorAll("#indexepi h3").forEach((el) => {
        if (el.innerHTML === "") {
          el.remove();
        }
      });

      // return an xmlseralised content
      let newDom = document.toString();

      let parsedDom = Parser.parse(newDom);
      //parse and fix weird jsdom moves

      return `<?xml version="1.0" standalone="no"?>
<!DOCTYPE html>
${serializeToString(parsedDom)}`;

      // .replace(/UTF&amp;#45;8/g, "utf-8")
      // .replace(/about:blank/g, "")
      // .replace(
      //   '<!--?xml version="1.0" standalone="no"?-->',
      //   '<?xml version="1.0" encoding="UTF-8" standalone="no"?><!DOCTYPE html>',
      // );
    } else {
      return content;
    }
  });
}
