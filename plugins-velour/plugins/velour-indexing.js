/**
 * transform index in links
 * to be transformed as a figure with figcaption.
 */

//check if prod or dev to add the right url

//
const isProduction = process.env.NODE_ENV === `production`;

// TODO: move that to some other place please
let pathPrefix = isProduction ? `/steles-puniques-carthage/` : ``;

export default function (eleventyConfig, options) {
  eleventyConfig.addShortcode(
    "indexlink",
    function (collection, link, oldlink, locationCaption) {
      let identifier = link
        .replace("fig-t01", "essai")
        .replace("fig-", "")
        .split(/[_-]/);

      let subcat = "";
      if (identifier[1] && !isNaN(identifier[1])) {
        subcat = `-${identifier[1]}`;
      }

      if (identifier[0] == "fig") {
        identifier.shift();
      }

      //identifier if there are two blocks
      let content;

      let classes = new Set();

      if (identifier.length == 1) {
        content = "";
      }

      // create classes
      else if (link.includes("fig-")) {
        classes.add("index-fig");
        if (link.includes("cat")) {
          content = identifier[1].replace(
            /fig0?/,
            `&#x00A0;<span class="symbol"><em>fig.</em><span>${identifier[0].replace(
              /cat0?/,
              "",
            )}-`,
          );
        } else {
          content = identifier[1].replace(
            /fig0?/,
            `&#x00A0;<span class="symbol"><em>fig.</em>&#x202F;`,
          );
        }
      } else if (link.includes("_fn")) {
        classes.add("index-fn");
        content = identifier[1].replace(
          "fn",
          `&#x00A0;<span class="symbol"><em>note</em>&#x202F;`,
        );
      } else if (link.includes("_p")) {
        let output;
        let number = identifier[1].replace("p", "");

        switch (number) {
          case "0":
            output = link.includes("cat") ? "état" : parseInt(number) + 1;
            break;
          case "1":
            output = link.includes("cat") ? "hist." : parseInt(number) + 1;
            break;
          case "2":
            output = link.includes("cat") ? "bibl." : parseInt(number) + 1;
            break;
          default:
            output = link.includes("cat")
              ? parseInt(number) - 2
              : parseInt(number) + 1;
            break;
        }

        content = `&#x00A0;<span class="symbol">§</span><span class="num">${output}</span>`;
      }
      if (!collection) {
        return `<p>there is no collection with that name </p>`;
      }

      // page.replace(" ", "").replace(" ", "").replace(".", "").toLowerCase()
      let item = collection.filter((a) => {
        return (
          a.data.id
            .replace(" ", "")
            .replace(" ", "")
            .replace(".", "")
            .replace("fig-", "")
            .replace("cat0", "cat")
            .toLowerCase()
            .trim() ==
          identifier[0]
            .replace(" ", "")
            .replace(" ", "")
            .replace(".", "")
            .replace("fig-", "")
            .replace("cat0", "cat")
            .toLowerCase()
            .trim()
        );
      });
      if (!item[0]) {
        return `<p>there is no item with that name: ${identifier} ${link} </p>`;
      }

      let classOutput = "";
      for (const classe of classes) {
        classOutput = classOutput + " " + classe;
      }

      if (locationCaption) {
        content = `&#x00A0;<span class="symbol"><em>fig.</em>&#x202F;${locationCaption.replace(
          "fig.",
          "",
        )}</span>`;
      }

      return `<a  ${classOutput ? `class="${classOutput}"` : ""} href="${
        pathPrefix ? pathPrefix : ""
      }${item[0].url}index.html#${link}" > <span class="unit">${
        item[0].data.indexid
      }${subcat ? subcat : ""}</span>${
        content ? `<span class="location">${content}</span>` : ""
      }</a>`;
    },
  );

  eleventyConfig.addShortcode("linkInfra", function (id) {
    let pageitem = id.split("_")[0] ? id.split("_")[0] : "";
    let elementtype = id.split("_")[1] ? id.split("_")[1] : "";
    let elementindex = id.split("_")[2] ? id.split("_")[2] : "";

    // paragraphe
    if (elementtype == "p") {
      elementtype = "§";
    }

    //footnote
    if (elementtype == "fn") {
      elementtype = "fn";
      elementindex = elementtype.replace("fn", "");
    }

    if (pageitem.includes("essai")) {
      return `<a class="link-intra" href="/essai/${pageitem.replace(
        "essai",
        "",
      )}/index.html#${id}"> <span class="link-partie">${romanize(
        parseInt(pageitem.replace("essai", "")),
      )}.</span>&#x00A0;<span class="symbol">${elementtype}</span><span class="link-number">${
        Number(elementindex) + Number(1)
      }</a>`;
    }
  });
}
function romanize(num) {
  if (isNaN(num)) return NaN;
  var digits = String(+num).split(""),
    key = [
      "",
      "C",
      "CC",
      "CCC",
      "CD",
      "D",
      "DC",
      "DCC",
      "DCCC",
      "CM",
      "",
      "X",
      "XX",
      "XXX",
      "XL",
      "L",
      "LX",
      "LXX",
      "LXXX",
      "XC",
      "",
      "I",
      "II",
      "III",
      "IV",
      "V",
      "VI",
      "VII",
      "VIII",
      "IX",
    ],
    roman = "",
    i = 3;
  while (i--) roman = (key[+digits.pop() + i * 10] || "") + roman;
  return Array(+digits.join("") + 1).join("M") + roman;
}
