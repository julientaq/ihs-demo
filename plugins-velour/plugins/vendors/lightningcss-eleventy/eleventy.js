const fs = require("node:fs");
const path = require("node:path");
const browserslist = require("browserslist");
const {
  transform,
  bundle,
  browserslistToTargets,
  composeVisitors,
} = require("lightningcss");

// Set default transpiling targets
let browserslistTargets = "> 0.2% and not dead";

// Check for user's browserslist
try {
  const package = path.resolve(__dirname, fs.realpathSync("package.json"));
  const userPkgBrowserslist = require(package);

  if (userPkgBrowserslist.browserslist) {
    browserslistTargets = userPkgBrowserslist.browserslist;
  } else {
    try {
      const browserslistrc = path.resolve(
        __dirname,
        fs.realpathSync(".browserslistrc"),
      );

      fs.readFile(browserslistrc, "utf8", (_err, data) => {
        if (data.length) {
          browserslistTargets = [];
        }

        data.split(/\r?\n/).forEach((line) => {
          if (line.length && !line.startsWith("#")) {
            browserslistTargets.push(line);
          }
        });
      });
    } catch (err) {
      // no .browserslistrc
    }
  }
} catch (err) {
  // no package browserslist
}

module.exports = (eleventyConfig, options) => {
  const defaults = {
    importPrefix: "_",
    nesting: true,
    customMedia: true,
    minify: true,
    sourceMap: false,
    visitors: [],
    customAtRules: {},
  };

  const {
    importPrefix,
    nesting,
    customMedia,
    minify,
    sourceMap,
    visitors,
    customAtRules,
  } = {
    ...defaults,
    ...options,
  };

  // add targets for lightningcss
  let targets = browserslistToTargets(browserslist(browserslistTargets));

  // Recognize CSS as a "template language"
  eleventyConfig.addTemplateFormats("css");

  // Process CSS with LightningCSS

  // a little something to get the inner files
  // const importRules = {};

  eleventyConfig.addExtension("css", {
    outputFileExtension: "css",
    compileOptions: {
      cache: false,
    },

    // find dependencies build
    compile: async function (_inputContent, inputPath) {
      // if you’re serving, just copy the css files,
      // else, you do the full run for css.

      if (process.env.ELEVENTY_RUN_MODE == "build") {
        let parsed = path.parse(inputPath);
        if (parsed.name.startsWith(importPrefix)) {
          // why not returning the file from the list?
          //
          // now where is the dependency graph?
          // rebuild all the files that use this dependency
          return;
        }

        //testing to have added depndencies
        // input dependency graph to manage
        if (_inputContent.includes("@import")) {
          // for each file create a list of files to look at
          const fileList = [];

          // get a list of import on the file your reading
          const importRuleRegex =
            /@import\s+(?:url\()?['"]?([^'"\);]+)['"]?\)?;/g;

          let match;
          while ((match = importRuleRegex.exec(_inputContent))) {
            fileList.push(match[1]);
          }

          this.addDependencies(inputPath, fileList);
        }

        // let filesToRebuild = [inputPath]

        return async () => {
          let { code } = await bundle({
            filename: inputPath,
            minify,
            sourceMap,
            targets,
            drafts: {
              nesting,
              customMedia,
            },
            customAtRules,
            visitor: composeVisitors(visitors),
          });
          return code;
        };
      } else {
        let parsed = path.parse(inputPath);
        if (parsed.name.startsWith(importPrefix)) {
          // why not returning the file from the list?
          //
          // now where is the dependency graph?
          // rebuild all the files that use this dependency
          // return;
        }

        //testing to have added depndencies
        // input dependency graph to manage
        if (_inputContent.includes("@import")) {
          // for each file create a list of files to look at
          const fileList = [];

          // get a list of import on the file your reading
          const importRuleRegex =
            /@import\s+(?:url\()?['"]?([^'"\);]+)['"]?\)?;/g;

          let match;
          while ((match = importRuleRegex.exec(_inputContent))) {
            fileList.push(match[1]);
          }

          this.addDependencies(inputPath, fileList);
        }

        return async () => {
          let { code } = await transform({
            filename: inputPath,
            code: Buffer.from(_inputContent),
            targets,
            drafts: {
              nesting,
              customMedia,
            },
            customAtRules,
          });
          return code;
        };
      }
    },
  });
};

/*
 *  find the name of the arrays containing a certain value, in our case we’re checking fro the input path.
 * */
function findArraysWithValue(obj, valueToFind) {
  const arrayNames = [];
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      const currentArray = obj[key];
      if (currentArray.includes(valueToFind)) {
        arrayNames.push(key); // Store the array name if the value is found
      }
    }
  }
  return arrayNames; // Return an array of array names
}
