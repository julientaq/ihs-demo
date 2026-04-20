import fs from "fs";
import { parseHTML } from "linkedom";

export default function (eleventyConfig, options) {
  eleventyConfig.addFilter("endNotesToSpanNotes", function (value) {
    let { document } = parseHTML(value);
    let notes = document.querySelectorAll('[id*="fnref"]');
    notes.forEach((note) => {
      let footnote = document.querySelector(`#${note.href.split("#")[1]}`);
      note
        .closest("sup")
        .insertAdjacentHTML(
          "afterend",
          `<span class="footnote">${
            footnote.querySelector("p")
              ? footnote.querySelector("p").innerHTML
              : footnote.innerHTML
          }</span>`,
        );
      note.closest("sup").remove();
      footnote.remove();
    });
    return document.toString();
  });

  //remove brackets
  eleventyConfig.addFilter("noteWithoutBracket", function (value) {
    let { document } = parseHTML(value);
    let notes = document.querySelectorAll(".footnote-ref a");
    notes.forEach((note) => {
      note.textContent = note.textContent.replace("[", "").replace("]", "");
    });
    return document.toString();
  });
}
