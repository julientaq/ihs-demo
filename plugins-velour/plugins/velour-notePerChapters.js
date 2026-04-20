import { parseHTML } from "linkedom";

export default function (eleventyConfig) {
  eleventyConfig.addFilter("notePerChapters", (value, pageId) => {
    const { document } = parseHTML(value);

    const noteCallouts = document.querySelectorAll(".footnote-ref a");
    if (!pageId) {
      pageId = "notThereLink";
    }
    const addBlock = pageId.replace(" ", "").replace(".", "").replace(" ", "");

    noteCallouts.forEach((callout) => {
      // find note
      const note = document.querySelector(
        callout.href.replace("about:blank", ""),
      );

      //reset the callout id and link
      callout.id = addBlock + "_" + callout.id;
      callout.href = "#" + addBlock + "_" + note.id;

      //reset the backlink
      note.querySelector(".footnote-backref").href = "#" + callout.id;

      //reset the note id
      note.id = addBlock + "_" + note.id;
    });

    return document.toString();
  });
}
