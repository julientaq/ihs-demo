import slugify from "slugify";
import { parseHTML } from "linkedom";

// TODO: in the future add a config files to refuse id for certain objects IN the book settings

export default function (eleventyConfig, options) {
  eleventyConfig.addFilter("addID", function (data, page, count = true) {
    if (!page) return data;
    let { document } = parseHTML(data);

    // new id for figure
    document.querySelectorAll("figure").forEach((el, index) => {
      if (el.id) {
        return;
      }

      el.id = `${page
        .replace(" ", "")
        .replace(" ", "")
        .replace(".", "")
        .toLowerCase()}_${el.tagName.toLowerCase()}_${index}`;

      el.insertAdjacentHTML(
        "afterbegin",
        `<span class="el-id">${el.id}</span>`,
      );
    });

    // new id for figure
    document.querySelectorAll("img").forEach((el, index) => {
      if (el.id) {
        return;
      }

      el.id = `${page.toLowerCase()}_${el.tagName.toLowerCase()}_${index}`;

      el.insertAdjacentHTML(
        "afterbegin",
        `<span class="el-id">${el.id}</span>`,
      );
    });

    // new id for ol
    document.querySelectorAll("ol").forEach((el, index) => {
      if (el.id) {
        return;
      }
      if (el.classList.contains("footnotes-list")) {
        return;
      }
      el.id = `${page.toLowerCase()}_${el.tagName.toLowerCase()}_${index}`;

      el.insertAdjacentHTML(
        "afterbegin",
        `<span class="el-id">${el.id}</span>`,
      );
    });
    // new id for ul
    document.querySelectorAll("ul").forEach((el, index) => {
      if (el.id) {
        return;
      }

      el.id = `${page.toLowerCase()}_${el.tagName.toLowerCase()}_${index}`;

      el.insertAdjacentHTML(
        "afterbegin",
        `<span class="el-id">${el.id}</span>`,
      );
    });
    // new id for li
    document.querySelectorAll("li").forEach((el, index) => {
      if (el.id) {
        return;
      }

      el.id = `${page.toLowerCase()}_${el.tagName.toLowerCase()}_${index}`;

      el.insertAdjacentHTML(
        "afterbegin",
        `<span class="el-id">${el.id}</span>`,
      );
    });

    // new id for dd
    document.querySelectorAll("dd").forEach((el, index) => {
      if (el.id) {
        return;
      }

      el.id = `${page.toLowerCase()}_${el.tagName.toLowerCase()}_${index}`;

      el.insertAdjacentHTML(
        "afterbegin",
        `<span class="el-id">${el.id}</span>`,
      );
    });

    // new id for h4
    document.querySelectorAll("h4").forEach((el, index) => {
      if (el.id) {
        return;
      }

      el.id = `${page.toLowerCase()}_${el.tagName.toLowerCase()}_${index}`;

      el.insertAdjacentHTML(
        "afterbegin",
        `<span class="el-id">${el.id}</span>`,
      );
    });

    // new id for title
    document.querySelectorAll("h2,h3,h4,h5,h6").forEach((el, index) => {
      if (el.id) {
        return;
      }

      el.id = `${page.toLowerCase()}_${el.tagName.toLowerCase()}_${index}`;
    });

    let ps = [...document.querySelectorAll("p")];

    let counter = 1;
    ps.forEach((el, index) => {
      //TODO  not the details (maybe we should add a proper don’t count class)
      if (
        el.closest(".footnote-item") ||
        el.closest("figure") ||
        el.closest(".technique") ||
        el.closest(".meta") ||
        el.closest("detail")
      ) {
      } else {
        el.id = `${page.toLowerCase()}_${el.tagName.toLowerCase()}_${counter}`;
        el.insertAdjacentHTML(
          "afterbegin",
          `<span class="el-id">${el.id}</span>`,
        );
        if (count) {
          // custom for the steles
          // if (el.closest(".louvre-liste-transcript")) {
          //   return;
          // }

          if (el.closest(".technique")) {
            return;
          }
          el.insertAdjacentHTML(
            "afterbegin",
            `<span class="count">${counter}</span>`,
          );
          counter++;
        }
      }
    });

    document.querySelectorAll("h2, h3, h4, h5, h6").forEach((el) => {
      if (el.id) return;
      el.id = slugify(el.textContent, { remove: /[*+~.()'"!:@,]/g });
    });

    return document.toString();
  });
}
