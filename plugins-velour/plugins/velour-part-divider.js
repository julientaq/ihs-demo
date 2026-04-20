import { parseHTML } from "linkedom";

export default function (eleventyConfig) {
  eleventyConfig.addFilter("partDivider", function (content) {
    return wrapSectionsInPart(content);
  });
}

function wrapSectionsInPart(htmlString) {
  const { document } = parseHTML(htmlString);

  // Find all h2 elements NOT already inside a .part
  const founds = Array.from(document.querySelectorAll("h2")).filter(
    (h2) => !h2.closest(".part"),
  );

  founds.forEach((found) => {
    const part = document.createElement("div");
    part.classList.add("part");

    // Insert before the h2
    found.parentNode.insertBefore(part, found);

    // Move h2 inside
    part.appendChild(found);

    // Move following siblings until the next h2 (not inside another .part)
    let next = part.nextSibling;
    while (
      next &&
      !(next.nodeType === 1 && next.tagName.toLowerCase() === "h2")
    ) {
      const toMove = next;
      next = next.nextSibling;
      part.appendChild(toMove);
    }
  });

  return document.toString();

  // const unfig = unwrapFigure(document);
  // document.querySelector(unfig);
}
//
// function unwrapFigure(document) {
//   // Find all figures in the document
//   const figures = Array.from(document.querySelectorAll("figure"));
//
//   figures.forEach((fig) => {
//     fig.insertAdjacentHTML("beforebegin", `</div>`);
//     fig.insertAdjacentHTML("afterEnd", `<div>`);
//   });
//
//   // Final cleanup: remove any empty <div> (purely structural leftovers)
//   document.querySelectorAll("div").forEach((div) => {
//     if (div.innerHTML.trim().length === 0) {
//       div.remove();
//     }
//   });
//
//   return document;
// }
