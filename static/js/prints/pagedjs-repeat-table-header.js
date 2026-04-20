class TableHeadClone extends Paged.Handler {
  constructor(chunker, polisher, caller) {
    super(chunker, polisher, caller);
  }

  renderNode(node, sourceNode) {
    if (node.tagName == "TR") {
      if (
        !node.previousElementSibling &
        !node.closest("thead") &
        (sourceNode.parentElement.querySelector("tr").dataset.ref !=
          node.dataset.ref)
      ) {
        let header = sourceNode
          .closest("table")
          .querySelector("thead")
          .cloneNode(true);
        if (node.closest("tbody")) {
          node.closest("tbody").insertAdjacentElement("beforebegin", header);
        } else {
          node.insertAdjacentElement("beforebegin", header);
        }
      }
    }
  }
}

Paged.registerHandlers(TableHeadClone);
