/* all the filters needed to generate an epub from the markdown content */

// 1.  use markdownIt xhtml

// 2.  link images to their right places (../Images/)
// 2b. link the css from theird righ place (done in the njk file)
// 3.  add fonts at their right place

//      list all files:
//      images: use the eleventy plugins
//      fonts: use the link in the css
//      xhtml files: create the list as they are built

// problem: how do i get the

//insert fig for epub

/**
 * This shortCode allow calling the data from another collection using the id,
 * to be transformed as a figure with figcaption.
 */

//add option to put image before or after the pararagph
import { parseHTML } from "linkedom";

export default function (eleventyConfig, options) {
  eleventyConfig.addFilter("listAssets", function (value) {
    let { document } = parseHTML(value);

    let assetsList = "";

    document.querySelectorAll("img").forEach((img) => {
      let image = {
        filename: img.src.split("/").pop(),
        ext: img.src.split(".").pop(),
        mediaType: "",
      };

      switch (image.ext) {
        case "jpeg":
        case "jpg":
        case "JPG":
        case "JPEG":
          image.mediaType = "image/jpeg";
          break;
        case "png":
        case "PNG":
          image.mediaType = "image/png";
          break;
      }

      assetsList =
        assetsList +
        `\n<item id="${image.filename}" href="Images/${image.filename}" media-type="${image.mediaType}" />`;
    });

    return assetsList;
  });
}
