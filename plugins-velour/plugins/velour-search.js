// based on https://rknight.me/using-pagefind-with-eleventy-for-search/
//
import { execSync } from "child_process";

export default function (eleventyConfig) {
  eleventyConfig.on("eleventy.after", () => {
    if (process.env.ELEVENTY_RUN_MODE == "build") {
      execSync(`npx pagefind --source public --glob \"**/*.html\"`, {
        encoding: "utf-8",
      });
    }
  });
}
