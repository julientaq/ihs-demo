import jsdom from "jsdom";
const { JSDOM } = jsdom;

export default function (eleventyConfig, options) {
  eleventyConfig.addFilter("resetImgUrl", function (value, baseURL = "") {
    var dom = new JSDOM(value);
    let document = dom.window.document;
    let images = document.querySelectorAll(".insertedFigure img");
    images.forEach((img) => {
      img.src = `${baseURL}${img.src}`;
    });
    return document.body.innerHTML;
  });
}
