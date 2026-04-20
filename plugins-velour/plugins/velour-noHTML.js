import jsdom from "jsdom";
import slugify from "slugify";
const { JSDOM } = jsdom;

export default function (eleventyConfig, options) {
  eleventyConfig.addFilter("noHtml", function (data) {
    if (!data) return "";
    return removeTags(data);
  });
}

function removeTags(str) {
  if (str === null || str === "") return false;
  else str = str.toString();
  return str.replace(/(<([^>]+)>)/gi, "");
}
