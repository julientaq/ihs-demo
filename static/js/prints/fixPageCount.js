class fixpageCount extends Paged.Handler {
  constructor(chunker, polisher, caller) {
    super(chunker, polisher, caller);
    this.restartEls = [];
  }
  onDeclaration(declaration, dItem, dList, rule) {
    if (declaration.property == "--page-start") {
      let sel = csstree.generate(rule.ruleNode.prelude);
      sel = sel.replace('[data-id="', "#");
      sel = sel.replace('"]', "");
      this.restartEls.push([sel, declaration.value.value]);
    }
  }

  afterRendered(pages) {
    this.restartEls.forEach((entry) => {
      //if start on left,  set the page to the right location
      if (document.querySelector(".Push")) {
        entry[1] = entry[1] - 1;
      }
      console.log(entry[0].slice(1));
      if (
        document.querySelector(entry[0]) ||
        document.querySelector(`[data-id="${entry[0].slice(1)}]`)
      ) {
        document.querySelectorAll(".pagedjs_page").forEach((page, index) => {
          page.querySelectorAll(".pagedjs_margin-content").forEach((mbox) => {
            mbox.dataset.pagefix = Number(entry[1]) + Number(index);
          });
        });
      }
    });
  }
}

Paged.registerHandlers(fixpageCount);
