export default class {
  data() {
    return {
      pagination: {
        data: "collections.wholeprint",
        size: 1,
        alias: "pageitem",
      },
      outputUrlFolder: "",
      output: "print",
      eleventyComputed: {
        permalink: (data) => {
          return `/print/${generateURL(data)}`;
        },

        layout: function (data) {
          let template = data.pageitem.data.template
            ? data.pageitem.data.template
            : data.pageitem.data.site.template;

          if (!template) {
            throw new Error("Missing template for layout");
          }

          return `${template}/web/web-base.njk`;
        },
        id: (data) => {
          return `${data.pageitem.data.id ? data.pageitem.data.id : data.pageitem.data.pubdate}/`;
        },
      },

      computedUrl: (data) => {
        return generateURL(data);
      },
    };
  }

  render(data) {
    return data.pageitem.templateContent;
  }
}

function generateURL(data) {
  const item = data.pageitem;
  if (!item?.data) return false;

  const d = item.data;

  const date = d.pubdate
    ? new Date(d.pubdate).toISOString().split("T")[0]
    : null;

  if (d.slug) {
    return `${d.slug}/index.html`;
  }

  if (!date) {
    //no date let’s use the id
    return `${d.editype || ""}/${data.id}/index.html`;
  }
  if (data.title) {
    //no date let’s use the id
    return `${d.editype || ""}/${this.slugify(data.title)}/index.html`;
  }

  return `${d.editype || ""}/${date}/index.html`;
}
