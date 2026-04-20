document.querySelectorAll("p, figure, li, figcaption").forEach((p) =>
  p.addEventListener("click", function() {
    if (!p.id) {
      if (p.closest(".footnote-item")) {
        navigator.clipboard.writeText(p.closest(".footnote-item").id);
        console.log("footnote copied");
        return;
      } else {
        console.log("no id for this element");
        return;
      }
    }
    navigator.clipboard.writeText(p.id);
    console.log("copied");
  }),
);
