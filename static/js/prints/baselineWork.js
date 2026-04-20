class baseline extends Paged.handler {
  constructor(chunker, polisher, caller) {
    super(chunker, polisher, caller);
  }
  renderNode(node, sourceNode) {
    console.log("lœl");
    // console.log(node);
    // console.log(node.tagName);

    if (node.previousElementSibling) {
      if (node.previousElementSibling.tagName === "FIGURE") {
        const el = node.element;
        startBaseline(node, 18);
      }
    }
  }
}
Paged.registerHandlers(baseline);

function startBaseline(element, baseline = 18) {
  // snap element after specific element on the baseline grid.

  if (element) {
    const elementOffset = element.offsetTop;

    const elementline = Math.floor(elementOffset / baseline);

    if (elementline != baseline) {
      const nextPline = (elementline + 1) * baseline;

      if (!(nextPline - elementOffset == baseline)) {
        element.style.paddingTop = `${nextPline - elementOffset}px`;
      }
    }
  }
}
