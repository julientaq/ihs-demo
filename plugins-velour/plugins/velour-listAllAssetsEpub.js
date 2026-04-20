export default function (eleventyConfig) {
  eleventyConfig.addTransform("listallContent", function (content, outputPath) {
    if (outputPath) {
      // console.log(outputPath)
    }

    return content; // no change done.
  });
}
