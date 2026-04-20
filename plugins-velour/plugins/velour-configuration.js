import yaml from "js-yaml";

// basic configuration for flax

export default function (eleventyConfig) {
  // accept data as yaml
  eleventyConfig.addDataExtension("yaml, yml", (contents) =>
    yaml.load(contents),
  );

  // quiet mode
  eleventyConfig.setQuietMode(true);

  //server
  // only copy file on build. otherwise fake the copy
  eleventyConfig.setServerPassthroughCopyBehavior("passthrough");

  eleventyConfig.setServerOptions({
    liveReload: true,
  });

  // passthrough file copy //
  eleventyConfig.addPassthroughCopy(
    { "static/tocopy": "/" },
    {
      expand: true,
    },
  );
  eleventyConfig.addPassthroughCopy(
    { "static/images": "/images" },
    {
      expand: true,
    },
  );
}
