class pushImageToTheirOwnPage extends Paged.Handler {
  constructor(chunker, polisher, caller) {
    super(chunker, polisher, caller);
    this.stelepoint = [];
  }

  onDeclaration(declaration, dItem, dList, rule) {
    // alter the image
    if (declaration.property == "--stele-point") {
      let sel = csstree.generate(rule.ruleNode.prelude);
      sel = sel.replace('[data-id="', "#");
      sel = sel.replace('"]', "");
      let itemsList = sel.split(",");
      itemsList.forEach((elId) => {
        // console.log(elId);
        this.stelepoint.push([elId, declaration.value.value]);
      });
    }
  }

  afterParsed(parsed) {
    this.stelepoint.forEach((stelepoint) => {
      if (parsed.querySelector(stelepoint[0])) {
        parsed.querySelector(stelepoint[0]).dataset.stelePoint = stelepoint[1];
      }
    });

    //check all points
    //
    let point = 0;
    parsed.querySelectorAll(".stele-unit").forEach((stele, index) => {
      // console.log(stele)
      // console.log(stele.dataset);
      point = stele.dataset?.stelePoint
        ? point + Number(stele.dataset.stelePoint)
        : point + 1;

      console.log(point);
      if (point >= 9) {
        console.log(stele.nextElementSibling);
        if (stele.nextElementSibling) {
          // console.log("point", point);
          //
          stele.insertAdjacentHTML(
            "afterend",
            `<p class="newbreak" style="position: absolute" data-break-before="page"></p>`,
          );
          point = 0;
        }
      }
    });
  }

  async finalizePage(pageFragment, oldpage) {
    // if there is an element you’re looking for
    if (pageFragment.querySelector(".stele-unit")) {
      pageFragment.classList.add("finished");
      // the spread operator is genius
      let figureList = [...pageFragment.querySelectorAll(".stele-unit figure")];

      // create a new page
      //
      let page = this.chunker.addPage();

      page.element.classList.add("pagedjs_catsteles_page");
      page.element.classList.add("pagedjs_mission_page");
      page.element.classList.add("catsteles");
      page.element.classList.add("pagedjs_named_page");
      // emulate the beforepage lyout to add the page to the flow pagedjs is waiting for
      await this.chunker.hooks.beforePageLayout.trigger(
        page,
        undefined,
        undefined,
        this.chunker,
      );
      this.emit("page", page);

      // create the wrapper
      const wrapper = document.createElement("div");
      wrapper.classList.add(`stele-${figureList.length}`);
      wrapper.classList.add(`stelewrap`);

      // fill the wrapper
      figureList.forEach((figure, index) => {
        wrapper.insertAdjacentHTML(
          "beforeend",
          `<figure class="${figure.className} ${figure.id}">${figure.innerHTML}</figure>`,
        );
      });

      //import the wrapper on the page
      page.element
        .querySelector(".pagedjs_page_content")
        .insertAdjacentElement("beforeend", wrapper);

      // page.element.querySelector(".pagedjs_margin-bottom-center .pagedjs_margin-content").insertAdjacentHTML("afterbegin", `<p class="customrunninhead">${document.querySelector("h1").innerHTML}</p>`)

      // emulate the finalize page to add the running boxes
      await this.chunker.hooks.afterPageLayout.trigger(
        page.element,
        page,
        undefined,
        this.chunker,
      );
      await this.chunker.hooks.finalizePage.trigger(
        page.element,
        page,
        undefined,
        this.chunker,
      );
      this.chunker.emit("renderedPage", page);
    }
  }
}

Paged.registerHandlers(pushImageToTheirOwnPage);
