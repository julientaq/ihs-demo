// custom louvre only

import { parseHTML } from "linkedom";

import slugify from "slugify";

// function to transorm link to figure to use their metadatad
export default function (eleventyConfig, options) {
  eleventyConfig.addFilter("link2cat", function (data, collection) {
    if (!collection) return data;
    const { document } = parseHTML(data);

    let voirfigs = document.querySelectorAll(".louvre-voir-cat");

    voirfigs.forEach((el) => {
      let item = collection.filter((a) => {
        return a.id == el.textContent;
      });
      if (!item[0]) {
        el.classList.add("noitem");
      } else {
        el.outerHTML = `<a class="louvre-voir-cat" href="/catalogue/${item[0].cat}/"><span class="cat-word">Cat.</span>&#x202F;<span class="cat-number">${item[0].cat}</span></a>`;
      }
    });
    return document.toString();
  });
}
