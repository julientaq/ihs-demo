let loc = document.querySelector("#realmeta");

if (loc) {
  let scrollbar = document.createElement("div");
  scrollbar.id = "scrollgutter";

  let scrolldot = document.createElement("div");
  scrolldot.id = "scrolldot";

  scrollbar.appendChild(scrolldot);
  loc.insertAdjacentElement("afterend", scrollbar);

  let isDragging = false;
  let isSyncingFromScroll = false;
  let isSyncingFromDrag = false;

  //drag & move
  scrolldot.addEventListener("pointerdown", (event) => {
    isDragging = true;
    scrolldot.setPointerCapture(event.pointerId);
  });

  scrolldot.addEventListener("pointermove", (event) => {
    if (!isDragging) return;
    if (isSyncingFromScroll) return;

    isSyncingFromDrag = true;

    const rect = scrollbar.getBoundingClientRect();

    let offsetY = event.clientY - rect.top;
    offsetY = Math.max(0, Math.min(offsetY, rect.height));

    scrolldot.style.top = `${offsetY}px`;

    let percent = (offsetY / rect.height) * 100;

    setScrollPosition(loc, percent);

    isSyncingFromDrag = false;
  });

  scrolldot.addEventListener("pointerup", () => {
    isDragging = false;
  });

  loc.addEventListener("scroll", () => {
    if (isSyncingFromDrag) return;

    isSyncingFromScroll = true;

    const percent = getScrollPosition(loc);
    const gutterHeight = scrollbar.clientHeight;

    scrolldot.style.top = `${(percent / 100) * gutterHeight}px`;

    isSyncingFromScroll = false;
  });
}

function getScrollPosition(parent) {
  const scrollable = parent.scrollHeight - parent.clientHeight;
  if (scrollable <= 0) return 0;

  return (parent.scrollTop / scrollable) * 100;
}

function setScrollPosition(parent, percent) {
  const scrollable = parent.scrollHeight - parent.clientHeight;
  parent.scrollTop = (percent / 100) * scrollable;
}
