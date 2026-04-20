class noticeStart extends Paged.Handler {
  constructor(chunker, polisher, caller) {
    super(chunker, polisher, caller);
  }

  beforeParsed(content) {
    content.querySelectorAll(".cat-images").forEach((startThing) => {
      if (startThing.querySelectorAll("figure").length == 2) {
        startThing.classList.add("movedPairs");
        startThing
          .closest("section")
          .querySelector("header")
          .insertAdjacentHTML("beforebegin", startThing.outerHTML);
        startThing.remove();
        return;
      }
      startThing.classList.add("movedImg");
      startThing
        .closest("section")
        .querySelector("header")
        .insertAdjacentHTML("beforebegin", startThing.outerHTML);
      startThing.remove();
    });
  }
  afterRendered(pages) {
    document.querySelectorAll(".movedImg").forEach((toMoveEl, index) => {
      console.log(toMoveEl);
      let pageToMoveFrom = toMoveEl.closest(".pagedjs_page");

      //if illustration on left page:
      pageToMoveFrom.querySelectorAll(".hasContent").forEach((el) => {
        el.remove();
      });

      // if illustration on right page
      // let pageToMoveTo = pageToMoveFrom.nextElementSibling;
      // previously used
      // if you want illustration on the right page:
      // let save = pageToMoveFrom.querySelector(".pagedjs_area").innerHTML;
      //
      // pageToMoveFrom.querySelector(".pagedjs_area").innerHTML =
      //   pageToMoveTo.querySelector(".pagedjs_area").innerHTML;
      //
      // pageToMoveTo.querySelector(".pagedjs_area").innerHTML = save;

      // pageToMoveTo.querySelectorAll(".hasContent").forEach((el) => {
      //   el.remove();
      // });
    });

    document.querySelectorAll(".movedPairs").forEach((toMoveEl, index) => {
      let pageToMoveFrom = toMoveEl.closest(".pagedjs_page");
      let pageToMoveTo = pageToMoveFrom.nextElementSibling.nextElementSibling;
      let save = pageToMoveFrom.querySelector(".pagedjs_area").innerHTML;
      pageToMoveFrom.querySelector(".pagedjs_area").innerHTML =
        pageToMoveTo.querySelector(".pagedjs_area").innerHTML;
      pageToMoveTo.querySelector(".pagedjs_area").innerHTML = save;
      pageToMoveTo.querySelectorAll(".hasContent").forEach((el) => {
        el.remove();
      });
    });
  }
}

Paged.registerHandlers(noticeStart);
