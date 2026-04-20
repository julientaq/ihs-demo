class moveToSectionStart extends Paged.Handler {
  constructor(chunker, polisher, caller) {
    super(chunker, polisher, caller);
    this.sectionStart = [];
  }
  onDeclaration(declaration, dItem, dList, rule) {
    if (declaration.property == "--experimental-move-to-section-start") {
      if (declaration.value.value.includes("yes")) {
        let sel = csstree.generate(rule.ruleNode.prelude);
        sel = sel.replace('[data-id="', "#");
        sel = sel.replace('"]', "");
        this.sectionStart.push(sel.split(","));
        console.log("sectionStart: ", this.nextPage);
      }
    }
  }

  afterParsed(parsed) {
    console.log("movedtosection");
    if (this.sectionStart.length > 0) {
      this.sectionStart.forEach((el) => {
        const element = parsed.querySelector(el);
        if (!element) return;
        element.closest("section").insertAdjacentElement("afterbegin", element);
      });
    }
  }
}

Paged.registerHandlers(moveToSectionStart);
