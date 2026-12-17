// Velour is a set of filters and config for eleventy licensed under MIT license

// configuration for the system
import config from "./plugins/velour-configuration.js";

import contentImagesPlugin from "./plugins/velour-copyImages.js";

import yaml from "js-yaml";

import velourcss from "./plugins/velour-css.js";
import velouraudio from "./plugins/velour-audio.js";
import collections from "./plugins/velour-collections.js";
import parseDate from "./plugins/velour-date.js";
import markdownify from "./plugins/velour-markdown.js";
import velourSlider from "./plugins/velour-slideshow.js";
import wikiFeats from "./plugins/velour-linkinside.js";
import velourdev from "./plugins/velour-dev-tools.js";
import imgMgmt from "./plugins/velour-image-management.js";
import svg from "./plugins/velour-inline-svg.js";
import allmeta from "./plugins/velour-get-all-meta.js";
import velourCleaner from "./plugins/velour-cleaner.js";
import limitData from "./plugins/velour-limitData.js";
import dateWrangler from "./plugins/velour-dateWrangler.js";
import reorderBlock from "./plugins/velour-reorderBlock.js";
import groupby from "./plugins/velour-groupby.js";
import indexLink from "./plugins/velour-indexing.js";
import epubize from "./plugins/velour-epubize.js";
import epubGenerator from "./plugins/velour-epubGenerator.js";
import credits from "./plugins/velour-credit.js";
import externalLinks from "./plugins/velour-external-links.js";
import longBib from "./plugins/velour-longBib.js";
import addID from "./plugins/velour-addid.js";
import moveFootnoteToSpan from "./plugins/velour-footnoteToSpan.js";
import transformTechniqueIntoSummary from "./plugins/velour-techniqueToSummary.js";
import notePerChapters from "./plugins/velour-notePerChapters.js";
import resetImgURL from "./plugins/velour-resetImgURL.js";
import endNotes from "./plugins/velour-footnoteOnly.js";
import noHTML from "./plugins/velour-noHTML.js";
import noticefix from "./plugins/velour-notice.js";
import listallContent from "./plugins/velour-listAllAssetsEpub.js";
import listAssets from "./plugins/velour-listAssets.js";
import velourfilters from "./plugins/velour-filters.js";
import link2cat from "./plugins/velour-voirCat.js";
import makefilters from "./plugins/velour-makefilters.js";
import velourUtils from "./plugins/velour-utils.js";
import getBookUnitFromToc from "./plugins/velour-getBookUnitFromToc.js";
import velourIntraLink from "./plugins/velour-intra-link.js";
import velourPartDivider from "./plugins/velour-part-divider.js";
import velourInsertFig from "./plugins/velour-insertFig.js";

export default function (eleventyConfig) {
  //collection for credits
  eleventyConfig.addPlugin(credits);

  eleventyConfig.addPlugin(contentImagesPlugin);

  //collection for credits
  eleventyConfig.addPlugin(velourInsertFig);

  eleventyConfig.addPlugin(velourIntraLink);

  // velour utils and helpers
  eleventyConfig.addPlugin(velourUtils);

  // generate filters for the catalog
  eleventyConfig.addPlugin(makefilters);

  // voir cat
  eleventyConfig.addPlugin(link2cat);

  //custom filters
  eleventyConfig.addPlugin(velourfilters);

  // short to long bibliogahpy
  eleventyConfig.addPlugin(longBib);

  // addid to allContent
  eleventyConfig.addPlugin(addID);

  // makefootnote to span
  eleventyConfig.addPlugin(moveFootnoteToSpan);

  //transform technique into summary
  eleventyConfig.addPlugin(transformTechniqueIntoSummary);

  // note per chapter
  eleventyConfig.addPlugin(notePerChapters);

  // reset image url; use image from other places
  eleventyConfig.addPlugin(resetImgURL);

  // index link
  eleventyConfig.addPlugin(indexLink);

  eleventyConfig.addPlugin(endNotes);

  //raw no html
  eleventyConfig.addPlugin(noHTML);

  // fix a problem with the notice
  eleventyConfig.addPlugin(noticefix);

  // list ev3rything
  eleventyConfig.addPlugin(listallContent);

  // list assets
  eleventyConfig.addPlugin(listAssets);

  //add yaml as a data for the site
  eleventyConfig.addDataExtension("yaml, yml", (contents, filePath) => {
    return yaml.load(contents);
  });

  eleventyConfig.addPlugin(externalLinks);

  //velour slider
  eleventyConfig.addPlugin(velourSlider);

  //velour indexing
  eleventyConfig.addPlugin(indexLink);

  //dev tools
  eleventyConfig.addPlugin(velourdev);

  // wiki feats
  eleventyConfig.addPlugin(wikiFeats);

  //image management tools
  eleventyConfig.addPlugin(imgMgmt);

  //svg tools
  eleventyConfig.addPlugin(svg);

  //allmeta tools
  eleventyConfig.addPlugin(allmeta);

  //css
  eleventyConfig.addPlugin(velouraudio);

  //set base config
  eleventyConfig.addPlugin(config);

  //search
  // eleventyConfig.addPlugin(veloursearch);

  //css
  eleventyConfig.addPlugin(velourcss);

  // add the date plugins
  eleventyConfig.addPlugin(parseDate);

  // add the markdown options plugins
  eleventyConfig.addPlugin(markdownify);

  // set collections
  eleventyConfig.addPlugin(collections);

  // clean the outputs
  eleventyConfig.addPlugin(velourCleaner);

  // some stuff coming from an old age
  eleventyConfig.addPlugin(limitData);
  eleventyConfig.addPlugin(dateWrangler);
  eleventyConfig.addPlugin(reorderBlock);
  eleventyConfig.addPlugin(groupby);

  // // epub generation
  // eleventyConfig.addPlugin(epubize);
  // eleventyConfig.addPlugin(epubGenerator);
  // eleventyConfig.addPlugin(getBookUnitFromToc);
}
