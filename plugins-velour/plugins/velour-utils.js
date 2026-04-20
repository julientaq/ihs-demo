export default function (eleventyConfig, options) {
  eleventyConfig.addFilter("where", function (coll, key, value) {
    return coll.filter(function (entry) {
      return entry[key].trim().toLowerCase() == value.trim().toLowerCase();
    });
  });

  eleventyConfig.addFilter("split", function (str, separator) {
    return str.split(separator);
  });

  eleventyConfig.addFilter("is_string", function (obj) {
    return typeof obj == "string";
  });
}
