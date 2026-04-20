class finalstep extends Paged.Handler {
  constructor(chunker, polisher, caller) {
    super(chunker, polisher, caller);
  }

  beforeParsed(content) {
    content.querySelectorAll(".footnotes").forEach((footnotesBlock) => {
      footnotesBlock.remove();
    });
  }

  afterRendered(pages) {
    document.body.style.setProperty("--check", "block");

    // remove the page with the push element
    if (document.querySelector(".Push")) {
      //remove the first page
      document.querySelector(".Push").closest(".pagedjs_page").remove();
    }

    if (document.querySelector(".footnotes")) {
      //remove the footnotesElement, because we don’t need them on our pdf
      document.querySelectorAll(".footnotes").forEach((footnote) => {
        if (
          footnote.closest(".pagedjs_page").style.background.length < 1 ||
          !footnote.querySelector("li")
        ) {
          footnote.closest(".pagedjs_page").remove();
        }
      });
    }
  }
}

Paged.registerHandlers(finalstep);
