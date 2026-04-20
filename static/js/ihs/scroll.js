let loc = document.querySelector("#realmeta");
let scrollEl = document.querySelector("#scrollgutter");
let dot = document.querySelector("#scrolldot");

if (loc) {
  let scrollbar = document.createElement("div");
  scrollbar.id = "scrollgutter";
  let scrolldot = document.createElement("div");
  scrolldot.id = "scrolldot";
  scrollbar.insertAdjacentElement("beforeend", scrolldot);
  loc.insertAdjacentElement("afterend", scrollbar);
  loc.addEventListener("scroll", (e) => {
    console.log(scrolldot);
    scrolldot.style.top = `${getScrollPosition(loc)}vh`;
  });
}

function getScrollPosition(parent) {
  const scrollTop = parent.scrollTop;
  const scrollHeight = parent.scrollHeight;
  const clientHeight = parent.clientHeight;

  const scrollable = scrollHeight - clientHeight;
  const pos = scrollTop / scrollable;

  return pos * 100;
}
