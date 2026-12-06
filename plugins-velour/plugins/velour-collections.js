//collections.js
// this file manage the possible collections for eleventy
// this include the menu system
// the dynamically created book collections

export default function (eleventyConfig) {
  eleventyConfig.addCollection("published", function (collectionApi) {
    // create a collection for everything that need to be in the menu, using the menutitle metadata

    let collection = collectionApi.getFilteredByGlob("./src/content/**/*.md");
    collection = collection.filter((e) => e.data.published == true);
    collection.forEach((entry) => {
      entry.data.computedUrl = `/${entry.data.editype}/${entry.data.id}`;
    });
    return collection;
  });
  eleventyConfig.addCollection("pages", function (collectionApi) {
    // create a collection for everything that need to be in the menu, using the menutitle metadata

    let collection = collectionApi.getFilteredByGlob(
      "./src/content/pages/**/*.md",
    );
    collection.forEach((entry) => {
      entry.data.computedUrl = `/${entry.data.editype}/${entry.data.id}`;
    });
    return collection;
  });

  eleventyConfig.addCollection("essays", function (collectionApi) {
    let collection = collectionApi.getFilteredByGlob(
      "./src/content/essays/**/*.(md|njk)",
    );

    collection.forEach((entry) => {
      entry.data.computedUrl = `/${entry.data.editype}/${entry.data.id}`;
    });
    return collection;
  });

  eleventyConfig.addCollection("books", function (collectionApi) {
    // create a collection for everything that need to be in the menu, using the menutitle metadata

    let collection = collectionApi.getFilteredByGlob(
      "./src/content/books/**/book.md",
    );

    // once we’ll know how we’ll sort them by date or sort is better made when calling the collection?
    // .sort(function (a, b) {
    //   return 1;
    // });
    return collection;
  });

  eleventyConfig.addCollection("microblog", function (collectionApi) {
    let collection = collectionApi.getFilteredByGlob(
      "./src/content/microblog/**/*.(md|njk)",
    );
    return collection;
  });

  // create a collection for all the page that have menu in there frontmatter
  // you can then get it with menu
  // create a collection for everything that need to be in the menu, using the menutitle metadata
  //
  //

  eleventyConfig.addCollection("inmenu", function (collectionApi) {
    let collection = collectionApi
      .getFilteredByGlob("./src/content/**/*.(md|njk)")
      .filter(function (item) {
        if (item.data?.inmenu == true) {
          return item;
        }
      });
    return collection;
  });

  eleventyConfig.addCollection("covers", function (collectionApi) {
    let collection = collectionApi
      .getFilteredByGlob("./src/content/covers/**/*.(md|njk)")
      .filter(function (item) {
        if (item.data?.sorties?.includes("cover")) {
          return item;
        }
      })
      .sort(function (a, b) {
        return String(a.data.order).localeCompare(
          String(b.data.order),
          undefined,
          {
            numeric: true,
          },
        );
      });
    return collection;
  });

  eleventyConfig.addCollection("wholeepub", function (collectionApi) {
    let collection = collectionApi
      .getFilteredByGlob("./src/content/**/*.(md|njk)")
      .filter(function (item) {
        if (item.data?.sorties?.includes("epub")) {
          return item;
        }
      })
      .sort(function (a, b) {
        return String(a.data.order).localeCompare(
          String(b.data.order),
          undefined,
          {
            numeric: true,
          },
        );
      });
    return collection;
  });
  eleventyConfig.addCollection("wholeprint", function (collectionApi) {
    let collection = collectionApi
      .getFilteredByGlob("./src/content/**/*.(md|njk)")
      .filter(function (item) {
        if (item.data?.sorties?.includes("print")) {
          return item;
        }
      })
      .sort(function (a, b) {
        return String(a.data.order).localeCompare(
          String(b.data.order),
          undefined,
          {
            numeric: true,
          },
        );
      });
    return collection;
  });

  eleventyConfig.addCollection("wholeweb", function (collectionApi) {
    let collection = collectionApi
      .getFilteredByGlob("./src/content/**/*.(md|njk)")
      .filter(function (item) {
        if (item.data?.sorties?.includes("web")) {
          return item;
        }
      });
    return collection;
  });
}
