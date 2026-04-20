import path from "path";

import { parseHTML } from "linkedom";

import fs from "fs";
import markdownIt from "markdown-it";
import markdownItPandoc from "markdown-it-pandoc";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

let options = {
  html: true, // Enable HTML tags in source
  linkify: true,
  breaks: true,
};

let markdownLib = markdownIt(options)
  // .use(markdownItSourceMap)
  .use(markdownItPandoc);

// get outputFolder based on process.env either "production" or "public"
const isProduction = process.env.NODE_ENV === `production`;

// const outputFolder = isProduction ? 'public' : 'dist'
const outputFolder = "public";
export default function (eleventyConfig) {
  let missingBib = "<h1>missing biblio entries</h1><ul>";
  eleventyConfig.addFilter("updateBib", (value, data, pageId, url) => {
    if (
      (Object.keys(data).length === 0 && data.constructor === Object) ||
      !data
    ) {
      return value;
    }

    const { document } = parseHTML(value);

    const bibCalls = document.querySelectorAll(".refAbr");

    // set bibdata
    const bibdata = [];
    data.map((a) => {
      bibdata.push(...a.entries);
    });

    for (let index = 0; index < bibCalls.length; index++) {
      const refAbr = bibCalls[index];

      let theRightEl = bibdata.filter((dataA) => {
        return (
          dataA?.refAbr
            ?.replace(/\s*/g, "")
            .replace(/_/g, "")
            .replace(/\*/g, "")
            .trim()
            .toLowerCase()
            .normalize() ===
          refAbr?.textContent
            ?.replace(/\s*/g, "")
            .replace(/_/g, "")
            .replace(/\*/g, "")
            .trim()
            .toLowerCase()
            .normalize()
        );
      });
      refAbr.insertAdjacentHTML(
        "afterend",
        `<span class="refLong"> ${
          theRightEl[0]?.refLong
            ? markdownLib
                .renderInline(theRightEl[0].refLong)
                .replace(/.$/, "")
                .trim()
            : ""
        }</span>`.trim(),
      );
      if (!theRightEl.length > 0) {
        refAbr.classList.add("missingBib");
        missingBib = `${missingBib} <li>${pageId}: ${refAbr.textContent}<a href="${url}">go</a> </li>`;
      }
    }

    // Check if the public folder exists
    const publicFolderPath = path.join(__dirname, "public");
    if (!fs.existsSync(publicFolderPath)) {
      // Create the public folder if it doesn't exist
      fs.mkdirSync(publicFolderPath, { recursive: true });
    }

    fs.writeFileSync(
      `public/bibliographyError.html`,
      `${missingBib}</ul>`,
      (e) => {
        console.log("there has been a error", e);
      },
    );
    return document.toString();
  });
}
