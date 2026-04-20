class essaiStart extends Paged.Handler {
  constructor(chunker, polisher, caller) {
    super(chunker, polisher, caller);
    this.makeCoverWith = [];
  }
  

  // create a section at the beginning to make a couver out of somerhing 
  
  onDeclaration(declaration, dItem, dList, rule) {
    // alter the image
    if (declaration.property == "--experimental-makecover") {
      let sel = csstree.generate(rule.ruleNode.prelude);
      sel = sel.replace('[data-id="', "#");
      sel = sel.replace('"]', "");
      let itemsList = sel.split(",");
      itemsList.forEach((elId) => {
        this.makeCoverWith.push([elId, declaration.value.value] );
      });
    }
  }

  afterParsed(parsed) {
    this.makeCoverWith.forEach(cover => {

      let query = cover[0]
      let meta = cover[1].trim().split('.')
      const object = parsed.querySelector(query)
      object.classList.add(meta[0]) 
      let parent = parsed.querySelector(query).closest('section')
      parent.insertAdjacentElement('beforebegin', parsed.querySelector(query))
      
      })
  }
}

Paged.registerHandlers(essaiStart);

