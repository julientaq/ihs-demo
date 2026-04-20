// we definitely want to remove that and update the template njk.
// modifiy the html for the notice on output
//
import jsdom from "jsdom";
const { JSDOM } = jsdom;

export default function (eleventyConfig) {
  // Can be sync or async
  eleventyConfig.addTransform("noticeFix", function (content) {
    if (!content) return;
    if (
      this.outputPath &&
      this.outputPath.includes("cats") &&
      !this.outputPath.includes("print")
    ) {
      let output = mergeTitle(content);
      // console.log(o);
      output = addPart(content);
      return output; // no change done  })
    } else {
      return content;
    }
  });
}

// [TODO]
// this block will merge two titles for when a notices has 2 cat images.
// should be done in the nunjucks and not as a final fix

function mergeTitle(content) {
  var dom = new JSDOM(content);
  let document = dom.window.document;
  let artefacts = document.querySelectorAll(".artefact");
  //if you can’t find any arteface do nothing
  if (!artefacts) return;
  let author = "",
    title = "";
  artefacts.forEach((artefact) => {
    let authorName = artefact.querySelector(".cat-author").innerHTML;
    if (!author.includes(authorName.trim())) {
      author = `${author} <span>${
        artefact.querySelector(".cat-author").innerHTML
      }</span>`;
    }
    title = `${title} <span>${
      artefact.querySelector(".cat-metaname").innerHTML
    }</span>`;

    artefact.remove();
  });

  // /update the image
  // mix 2 images in one TO DO: in the nunjucks
  let catimages = document.querySelector(".cat-images");
  let figureNew = document.createElement("figure");
  let images = catimages.querySelectorAll("figure");
  figureNew.classList.add(`fig-${images.length}`);
  images.forEach((figure) => {
    figureNew.insertAdjacentHTML("beforeend", `<div>${figure.innerHTML}</div>`);
    figure.remove();
  });

  catimages.insertAdjacentElement("beforeend", figureNew);

  document
    .querySelector("header")
    .insertAdjacentHTML(
      "beforeend",
      `<div class="artefact"> <p class="cat-author">${author}</p> <h1><span class="cat-metaname">${title}</span></h1> </div> `,
    );

  return dom.serialize();
}

function addPart(content) {
  var dom = new JSDOM(content);
  let document = dom.window.document;

  const headings = Array.from(dom.querySelectorAll("h2"));

  // console.log(headings);
  headings.forEach((h2, i) => {
    const wrapper = document.createElement("div");
    wrapper.className = "part";

    // Insert wrapper before the current h2
    root.insertBefore(wrapper, h2);
    wrapper.appendChild(h2);

    // Move all siblings until the next h2 (or end of container)
    let next = h2.nextSibling;
    while (next && !(next.tagName === "H2")) {
      const toMove = next;
      next = next.nextSibling;
      wrapper.appendChild(toMove);
    }
  });

  return dom.serialize();
}
