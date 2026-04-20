import fs from "fs";
import yaml from "js-yaml";
import path from "path";
import { create } from "xmlbuilder2";
import { v4 as uuid } from "uuid";
import mime from "mime-types";
import { warn } from "console";
import md5 from "md5";

import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = import.meta.dirname;

export default function (eleventyConfig) {
  //if not epub get out
  if (process.env.ELEVENTYTYPE == "print" || process.env.ELEVENTYTYPE == "web")
    return;

  eleventyConfig.on("eleventy.after", async () => {
    // dirname
    // const __filename = fileURLToPath(import.meta.url);
    // const __dirname = import.meta.dirname;

    const outputFolder = "public";

    // 1. Get the data
    // meta data from yaml to variables to use
    const metaData = yamlToMeta("../../src/content/data/book.yaml");

    // book id from the meta too
    let getISBN = metaData.metadata.format.find((e) => e.type == "epub")
      .identifiers.isbn;
    const bookid = bookIdGenerator(getISBN);
    const lang = metaData.metadata.language;

    // const keyword =

    const title = `${metaData.metadata.title ? metaData.metadata.title + ". " : ""} ${metaData.metadata.subtitle ? metaData.metadata.subtitle : ""}`;

    // 02. list of author
    const creators = metaData.metadata.contributors;

    // 03. Make the spine

    // if there is no spine, make no epub
    //
    // if (!fs.existsSync(`../../${outputFolder}/temp/epub/spineyaml.yaml`));

    const metaSpine = yamlToMeta(
      `../../${outputFolder}/temp/epub/spineyaml.yaml`,
    );

    if (!metaSpine) {
      return;
    }

    if (!metaSpine?.chapters) {
      return console.warn("no content to build from");
    }
    const spineItems = Array.from(metaSpine?.chapters);

    let spineData = [];

    spineItems.forEach((item) => {
      if (spineData.includes("nav")) {
        spineData.push({
          "@idref": nav.xhtml,
          "@linear": "no",
        });
      } else if (spineData.includes("cover")) {
        spineData.push({
          "@idref": item,
          "@linear": "no",
        });
      } else {
        spineData.push({
          "@idref": item,
        });
      }
    });

    let manifestItems = readManifestFiles(`../../${outputFolder}/epub/OEBPS`);

    const imagelistModule = await safeImport(
      path.resolve(__dirname, "../../public/temp/epub/imagelist.js"),
    );
    const imagelist = imagelistModule?.default || [];

    manifestItems = [...manifestItems, ...imagelist];

    const updatedManifest = manifestItems.filter(
      (item, index, self) =>
        index === self.findIndex((obj) => obj["@href"] === item["@href"]),
    );

    // manifestItems, make sure you have only one image for each
    let xmlData = generateXML(
      bookid,
      lang,
      creators,
      spineData,
      updatedManifest,
      title,
      metaData,
    );

    // 04. Generate the file
    // generate File!

    writeContentOpf(xmlData, outputFolder);
  });
}
// -- Read the yaml
// read yaml file and bring back data

export function yamlToMeta(yamlFile) {
  const __dirname = import.meta.dirname;

  try {
    let fileContents = fs.readFileSync(
      path.resolve(__dirname, yamlFile),
      "utf8",
    );
    let data = yaml.load(fileContents);
    return data;
  } catch (e) {
    console.error(e);
  }
}

//-- Write the file
function writeContentOpf(xml, outputFolder) {
  // fs.writeFileSync(`./content.opf`);
  fs.writeFileSync(
    `${path.resolve(
      __dirname,
      `../../${outputFolder}/epub/OEBPS/`,
    )}/content.opf`,
    xml,
    "utf8",
  );
}

function generateXML(
  bookid,
  lang,
  creators,
  spine,
  manifestItems,
  title,
  data,
) {
  //meta data
  const dc = "http://purl.org/dc/elements/1.1/";
  const idpf = "http://www.idpf.org/2007/opf";

  //generate xml
  let root = create({ version: "1.0" })
    .ele(idpf, "package")
    .att("http://www.w3.org/2000/xmlns/", "xmlns:dc", dc)
    .att("version", "3.0")
    .att("unique-identifier", "pub-identifier")
    .att("xml:lang", lang)
    .ele("metadata")
    .ele("dc:language")
    .txt(lang)
    .up()

    //backtoroot
    .ele("dc:identifier")
    .att("id", "pub-identifier")
    .txt("urn:isbn:" + bookid)
    .up()

    //backtoroot
    .ele("dc:identifier")
    .att("id", "BookId")
    .txt("urn:uuid:" + isbnToUUID(bookid))
    .up()

    //backtoroot
    .ele("dc:title")
    .txt(title)
    .up()

    //backtoroot
    .ele("dc:format")
    .txt("application/epub+zip")
    .up();

  //backtoroot
  data.metadata.keywords?.fr.forEach((keyword) => {
    //add a keyword as a subject
    root.ele("dc:subject").txt(keyword).up();
  });

  root
    .ele("dc:description")
    .txt(data.metadata.description ? data.metadata.description : "")
    .up();

  //creators
  data.metadata.contributors.forEach((name) => {
    root
      .ele({
        "dc:creator": name.complete_name,
      })
      .up();
  });

  root.ele("dc:date").txt(data.metadata.publication_date).up();

  //if publisher
  if (data.metadata.publisher) {
    root.ele("dc:publisher").txt(data.metadata.publisher).up();
  }

  root
    .ele("meta")
    .att("property", "dcterms:modified")
    .txt(new Date().toISOString().replace(/\.\d\d\dZ/, "Z"))
    .up()

    .ele("meta")
    .att("name", "cover")
    .att("content", "cover.jpg")
    .up()

    //accessibility
    .ele("meta")
    .att("property", "schema:accessMode")
    .txt("textual")
    .up()
    .ele("meta")
    .att("property", "schema:accessMode")
    .txt("visual")
    .up()
    .ele("meta")
    .att("property", "schema:accessibilityFeature")
    .txt("captions")
    .up()
    .ele("meta")
    .att("property", "schema:accessibilityFeature")
    .txt("alternativeText")
    .up()
    .ele("meta")
    .att("property", "schema:accessibilityHazard")
    .txt("none")
    .up()
    .ele("meta")
    .att("property", "schema:accessibilitySummary")
    .txt(
      "This publication conforms to the EPUB Accessibility specification at WCAG Level AA.",
    )
    .up()
    .ele("meta")
    .att("property", "schema:accessModeSufficient")
    .txt("textual,visual")
    .up()
    .ele("meta")
    .att("property", "dcterms:conformsTo")
    .txt(
      "This publication conforms to the EPUB Accessibility specification at WCAG Level AA.",
    )
    .up()

    .up()
    .ele("manifest")
    // .ele('item')
    // .att('id', 'nav.xhtml')
    // .att('properties', 'nav')
    // .att('media-type', 'application/xhtml+xml')
    // .att('href', 'nav.xhtml')
    // .up()
    .ele({
      item: manifestItems,
    })
    .up()
    .up()
    .ele("spine")
    .att("toc", "toc.ncx")
    .ele({
      itemref: spine,
    })
    .up()
    .up();

  // for the cover in the future
  // .ele("guide")
  // .ele("reference")
  // .att("type", "cover")
  // .att("title", "Couverture")
  // .att("href", "Text/cover-antoon-van-dyck.xhtml")
  // .up();

  const xml = root.end({ prettyPrint: true });

  return xml;
}

function readManifestFiles(dirPath = outputFolder, manifestItems) {
  // get dirPath
  dirPath = path.resolve(__dirname, dirPath);
  // dirPath = outputFolder

  try {
    let files = fs.readdirSync(dirPath);

    manifestItems = manifestItems || [];

    files.forEach(function (file) {
      if (fs.statSync(dirPath + "/" + file).isDirectory()) {
        manifestItems = readManifestFiles(dirPath + "/" + file, manifestItems);
      } else {
        //do nothing tger
        if (!file.includes(".DS_Store")) {
          if (file.includes("content.opf")) {
            // do nothing
          } else if (file.includes("nav.xhtml")) {
            manifestItems.push({
              "@id": file,
              "@media-type": "application/xhtml+xml",
              "@href": path.join(dirPath, "/", file).split("OEBPS/")[1],
              "@properties": "nav",
            });
          } else if (file.includes("cover") && file.includes("xhtml")) {
            manifestItems.push({
              "@id": file,
              "@media-type": "application/xhtml+xml",
              "@href": path.join(dirPath, "/", file).split("OEBPS/")[1],
              "@properties": "svg",
            });
          } else if (file.includes("cover") && file.includes("jpg")) {
            manifestItems.push({
              "@id": file,
              "@media-type": "image/jpeg",
              "@href": path.join(dirPath, "/", file).split("OEBPS/")[1],
              "@properties": "cover-image",
            });
          } else if (
            mime.lookup(file) === "application/x-dtbncx+xml" ||
            mime.lookup(file) === "text/css" ||
            mime.lookup(file) === "image/svg+xml" ||
            mime.lookup(file) === "image/jpg" ||
            mime.lookup(file) === "image/png" ||
            mime.lookup(file) === "image/gif" ||
            mime.lookup(file) === "image/jpeg"
          ) {
            manifestItems.push({
              "@id": file,
              "@media-type": mime.lookup(file),
              // '@href': 'OEBPS/' + file,
              "@href": path.join(dirPath, "/", file).split("OEBPS/")[1],
            });
          } else {
            manifestItems.push({
              "@id": file,
              "@media-type": mime.lookup(file),
              "@href": path.join(dirPath, "/", file).split("OEBPS/")[1],
              // '@href': 'OEBPS/' + file,
            });
          }
        }
      }
    });

    return manifestItems;
  } catch (e) {
    console.error(e);
  }
}

function bookIdGenerator(idnumber) {
  // if there is no specified number
  if (!idnumber) {
    return uuid();
  }
  // else use the specified number
  else return idnumber;
}

function isbnToUUID(idNumber) {
  const md5Hash = md5(idNumber);
  return (
    md5Hash.substring(0, 8) +
    "-" +
    md5Hash.substring(8, 12) +
    "-" +
    md5Hash.substring(12, 16) +
    "-" +
    md5Hash.substring(16, 20) +
    "-" +
    md5Hash.substring(20)
  ).toLowerCase();
}

// when eleventy is done generating the file, do the epub content opf
//
async function safeImport(filePath) {
  if (fs.existsSync(filePath)) {
    return import(filePath);
  } else {
    console.warn("File not found:", filePath);
    return null;
  }
}
