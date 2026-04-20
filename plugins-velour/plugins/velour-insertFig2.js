/**
 * This shortCode allow calling the data from another collection using the id,
 * to be transformed as a figure with figcaption.
 and transform linkis to figure in links 
 */
import { parseHTML } from "linkedom";

import markdownIt from "markdown-it";
import markdownItPandoc from "markdown-it-pandoc";
import { yamlToMeta } from "./velour-epubGenerator.js";

// import config from "../../src/content/data/site.json" with { type: "json" };
// let’s use book.yaml for the config instead of book.sitejson

// import config from "../../src/content/data/site.json" with { type: "json" };
// const config = yamlToMeta("../../src/content/data/site.yml").site;

console.log(config);

let downloadIcon = `<svg class="svg-icon" viewBox="0 0 20 20"> <path fill="none" d="M15.608,6.262h-2.338v0.935h2.338c0.516,0,0.934,0.418,0.934,0.935v8.879c0,0.517-0.418,0.935-0.934,0.935H4.392c-0.516,0-0.935-0.418-0.935-0.935V8.131c0-0.516,0.419-0.935,0.935-0.935h2.336V6.262H4.392c-1.032,0-1.869,0.837-1.869,1.869v8.879c0,1.031,0.837,1.869,1.869,1.869h11.216c1.031,0,1.869-0.838,1.869-1.869V8.131C17.478,7.099,16.64,6.262,15.608,6.262z M9.513,11.973c0.017,0.082,0.047,0.162,0.109,0.226c0.104,0.106,0.243,0.143,0.378,0.126c0.135,0.017,0.274-0.02,0.377-0.126c0.064-0.065,0.097-0.147,0.115-0.231l1.708-1.751c0.178-0.183,0.178-0.479,0-0.662c-0.178-0.182-0.467-0.182-0.645,0l-1.101,1.129V1.588c0-0.258-0.204-0.467-0.456-0.467c-0.252,0-0.456,0.209-0.456,0.467v9.094L8.443,9.553c-0.178-0.182-0.467-0.182-0.645,0c-0.178,0.184-0.178,0.479,0,0.662L9.513,11.973z"></path> </svg>`;

const options = {
  html: true, // Enable HTML tags in source
  linkify: true, // Autoconvert URL-like text to links
};

let markdownLib = markdownIt(options)
  // .use(markdownItSourceMap)
  .use(markdownItPandoc);

//add option to put image before or after the pararagph

export default function (eleventyConfig, options) {
  eleventyConfig.addShortcode("insertFig", function (data) {
    return data;
  });

  eleventyConfig.addShortcode(
    "insertFig3232",
    function (
      collection,
      id,
      sticky = true,
      deepzoomButton = false,
      bigSize = false,
    ) {
      if (!collection) {
        return `<p class="debug">la collection est vide</p>`;
      }

      let item = collection.filter((a) => a.data.id == id);

      if (!item[0]) {
        return `<p class="debug">Impossible de trouver la figure ${id}</p>`;
      }

      let imgUrl, imgClasses;
      // si l’image n’existe pas, fait un fantome
      if (!item[0].data?.original_id) {
        imgUrl = `${item[0].data.id}_FANTOME.JPG`;
        imgClasses = "fantome";
      } else {
        if (item[0].data.id) {
          imgUrl = item[0].data.id;
        }
        // get the image from localid
        if (item[0].data?.original_id) {
          imgUrl = `${
            config.imageSourceUrl ? config.imageSourceUrl : "/images"
          }/${imgUrl}_${item[0].data.original_id}`;
        }
        if (item[0].data?.original_suffix) {
          imgUrl = `${imgUrl}.${item[0].data.original_suffix}`;
        }
      }

      let output = `<figure id="${item[0].data.id.trim()}" class="insertedFigure ${imgClasses ? imgClasses : ""} ${
        bigSize ? "bigsize" : ""
      }" role="figure" aria-label="${
        item[0].data?.alt
          ? markdownLib.renderInline(item[0].data.alt).trim()
          : "no alt text!"
      }"> ${
        deepzoomButton ? '<button class="deepzoomButton">zoom</button>' : ""
      }<img data-deepZoomUrl="${config.tilesSourceUrl}/${
        item[0].data.id
      }" id="img-${item[0].data.id}" src="${imgUrl}" alt="${
        item[0].data.alt
          ? markdownLib.renderInline(item[0].data.alt).trim()
          : "no alt text!"
      }" ${
        item[0].data.long_desc ? `longdesc="#longdesc-${item[0].data.id}"` : ``
      } oncontextmenu="return true" /> <figcaption><span class="fig-number">${
        item[0].data.contextual_id
      }</span> ${
        item[0].data.caption
          ? markdownLib.renderInline(item[0].data.caption).trim()
          : "no caption yet"
      } <span class="creditphoto"><span class="namecreditphoto">${
        item[0].data.creditnumerique
          ? item[0].data.creditnumerique
          : item[0].data.credit
      }</span></span> ${
        item[0].data.download == "yes"
          ? `<a class="download-image" download href="${imgUrl}" title="Télécharger cette image"><span class="downicon">${downloadIcon}</span></a>`
          : ""
      }</figcaption>
      ${
        item[0].data.long_desc
          ? ` <div class="longdesc" id="longdesc-${item[0].data.id}" class='longdesc-only'>${markdownLib.renderInline(
              item[0].data.long_desc.trim(),
            )}</div> `
          : ""
      }</figure > `;

      return output;
    },
  );
}
