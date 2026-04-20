// TODO: remove jsdom and use linkedHTML like everywhere else
//

import jsdom from "jsdom";
const { JSDOM } = jsdom;

import slugify from "slugify";

export default function (eleventyConfig, options) {
  eleventyConfig.addFilter("techniqueSummary", function (data) {
    let doc = new JSDOM(data);
    doc.window.document.querySelectorAll(".technique h4").forEach((el) => {
      let details = doc.window.document.createElement("details");
      details.classList = slugify(el.textContent.split(" ")[0].toLowerCase());
      details.innerHTML = `<summary>${el.innerHTML}</summary>`;
      details.insertAdjacentHTML(
        "beforeend",
        `${el.nextElementSibling.outerHTML}`,
      );
      el.insertAdjacentElement("beforebegin", details);
      el.nextElementSibling.remove();
      el.remove();
    });

    return doc.window.document.body.innerHTML;
  });
}
