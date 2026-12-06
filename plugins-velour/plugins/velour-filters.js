export default function (eleventyConfig, options) {
  eleventyConfig.addFilter("wbrToUrlInline", function (data) {
    data = data
      .replace(/\/\//g, "//\u003Cwbr\u003E")
      .replace(/\,/g, ",\u003Cwbr\u003E")
      .replace(/(\/|\~|\-|\.|\,|\_|\?|\#|\%)/g, "\u003Cwbr\u003E$1")
      .replace(/\-/g, "\u003Cwbr\u003E&#x2011;");
    return data;
    // return dom.serialize()
  });

  eleventyConfig.addFilter("wbrToUrl", function (value) {
    const dom = new JSDOM(value);
    const document = dom.window.document;
    let links = dom.window.document.body.querySelectorAll(
      'a[href^="http"], a[href^="www"]',
    );
    links.forEach((link) => {
      link.innerHTML = link.innerHTML
        .replace(/\/\//g, "//\u003Cwbr\u003E")
        .replace(/\,/g, ",\u003Cwbr\u003E")
        .replace(/(\/|\~|\-|\.|\,|\_|\?|\#|\%)/g, "\u003Cwbr\u003E$1")
        .replace(/\-/g, "\u003Cwbr\u003E&#x2011;");
    });
    return document.body.innerHTML;
    // return dom.serialize()
  });

  eleventyConfig.addFilter("orderBy", function (collection, meta, order) {
    switch (order) {
      case "desc":
        return collection.sort(a, (b) => {
          if (a.data[meta] && b.data[meta]) {
            return String(a.data[meta]).localeCompare(
              -String(b.data[meta]),
              undefined,
              {
                numeric: true,
              },
            );
          } else {
            return collection;
          }
        });
      case "asc":
      default:
        return collection.sort((a, b) => {
          if (a.data[meta] && b.data[meta]) {
            return String(a.data[meta]).localeCompare(
              String(b.data[meta]),
              undefined,
              {
                numeric: true,
              },
            );
          } else {
            return collection;
          }
        });
    }
  });

  // sort credit
  eleventyConfig.addFilter("sortCredit", function (data) {
    const credits = {};

    data.forEach((item) => {
      const { credit, ...content } = item;

      if (!credits[credit]) {
        credits[credit] = [];
      }

      credits[credit].push({
        credit,
        content,
      });
    });

    return credits;
  });
}
