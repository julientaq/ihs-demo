// a filter to update links for all files intra
//
//

import { parseHTML } from "linkedom";

//add option to put image before or after the pararagph

export default function (eleventyConfig, options) {
  eleventyConfig.addFilter(
    "intralinks",
    function (content, collections, output) {
      //if there is no collection do nothing
      if (!collections.wholebook) return content;

      const { document } = parseHTML(content);

      //output

      let intralinks = document.querySelectorAll(`a[href^="intra:"]`);

      intralinks.forEach((link) => {
        let url = link.href;
        let type = url.slice(6).split("_")[0].toLowerCase();

        if (type == "anchor") {
          let linkupdate = buildAnchorUrl(url, output, collections);
          if (!linkupdate) return;
          link.classList.add("intra-anchor");
          link.href = linkupdate.url;
          link.innerHTML = linkupdate.content;
        } else if (type == "fig") {
          link.classList.add("intra-fig");
          let linkupdate = buildFigureUrl(url, output, collections);
          if (!linkupdate) return;
          link.href = linkupdate.url;
          link.innerHTML = linkupdate.content;
        } else if (type == "bookunit" || !type) {
          link.classList.add("intra-bookunit");
          let linkupdate = buildUnitUrl(url, output, collections);
          if (!linkupdate) return;
          link.href = linkupdate.url;
          link.innerHTML = linkupdate.content;
        }
      });

      // replace the insert fig with the insert fig
      document.querySelectorAll(".insert-figure-here").forEach((el) => {
        let item = collections.figures.filter((a) => {
          return a.data.id == el.innerHTML;
        });

        // if there is no item do nothing
        if (!item[0] || !item[0].data) return;
        el.dataset.figid = item[0].data.id;

        el.outerHTML =
          `<a class="velour-voir-figure" href="#${item[0]?.data?.id}">${item[0]?.data.contextual_id}</a>`.trim();
      });

      return document.toString();

      return document.toString();
    },
  );
}

function buildUnitUrl(string, output, collections) {
  //get the item id
  const itemId = string.split("bookunit_")[1];

  //look for it in the collections
  let item = collections.wholebook.filter((a) => {
    return a.data.id == itemId;
  });

  //build the url
  let content, url;
  switch (output) {
    case "epub":
      url = `./${item[0].data.id}.xhtml`;
      content = item[0]?.data?.title;
      break;
    case "print":
      url = `#${item[0].data.id}`;
      content = item[0]?.data?.title;
      break;
    case "web":
    default:
      url = `/${item[0].data.id}`;
      content = item[0]?.data.title;
      break;
  }
  return { content, url };
}
function buildAnchorUrl(string, output, collections) {
  //get the item id
  const itemId = string.split("anchor_")[1];
  const object = itemId.split("_")[2];
  let page = itemId.split("_")[0];

  // find the title of the object
  let item = collections.wholebook.find((a) => {
    return a.data.id == page;
  });

  //build the url
  let content, url;
  switch (output) {
    case "epub":
      url = `./${page}.xhtml#${itemId}`;
      break;
    case "print":
      url = `#${itemId}`;
      break;
    case "web":
    default:
      url = `/${page}/#${itemId}`;
      break;
  }

  content = `${item.data.title} § ${object}`;

  return { url, content };
}

function buildFigureUrl(string, output, collections) {
  let url, content;

  const itemId = string.split("fig_")[1];

  let item = collections.figures.filter((a) => {
    return a.data.id == itemId;
  });

  // let find whre the fig is use so we don’t need to manipulate the id too much, and only show wher the image appears once
  if (item[0]) {
    let foundsFig = [];

    if (collections.wholebook) {
      collections.wholebook.forEach((chap) => {
        //check the artifacts first , then the content
        //

        let regex = new RegExp(`"${item[0].data.id}"`, "ig");

        if (chap.templateContent.match(regex)) {
          foundsFig.push({ id: chap.data.id, title: chap.data.title });
        }
      });

      if (foundsFig?.length > 0) {
        switch (output) {
          case "epub":
            url = `./${foundsFig[0]?.id}.xhtml#${item[0]?.data?.id}`;
            content = item[0]?.data?.contextual_id;
            break;
          case "print":
            url = `#${item[0]?.data?.id}`;
            content = item[0]?.data?.contextual_id;
            break;
          case "web":
          default:
            url = `/${foundsFig[0]?.id}/#${item[0]?.data?.id}`;
            content = item[0]?.data.contextual_id;
            break;
        }
      }
      // not sure we need a else here as we don’t touch someting if there is nothing to update
      //       else {
      //   switch (output) {
      //     case "epub":
      //       url = `./${foundsFig[0]?.id}.xhtml#${item[0]?.data?.id}`;
      //       content = item[0]?.data?.contextual_id;
      //       break;
      //     case "print":
      //       url = `#${item[0]?.data?.id}`;
      //       content = item[0]?.data?.contextual_id;
      //       break;
      //     case "web":
      //     default:
      //       url = `/${foundsFig[0]?.id}/#${item[0]?.data?.id}`;
      //       content = item[0]?.data.contextual_id;
      //       break;
      //   }
      // }
    }
    return { content, url };
  }
}

function buildUrl(page, fragment) {
  switch (output) {
    case "epub":
      break;
    case "print":
      break;
    case "web":
    default:
      break;
  }
}
