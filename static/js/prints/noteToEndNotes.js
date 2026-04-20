class noteToEnd extends Paged.Handler {
  constructor(chunker, polisher, caller) {
    super(chunker, polisher, caller);
    this.noteWrapper
  }

  beforeParsed(content) {
    console.log(content);
    this.noteWrapper = document.createElement('section')
    this.noteWrapper.classList.add('note-wrapper')
    let sections = content.querySelectorAll("section");
    sections.forEach(section => {

      let title = ""

      if (!section.querySelector('.footnotes')) return console.log('no footnotes in taht section')
      if (!section.querySelector('h1')) {title = "<h2>no title in that section!</h2>"} 
      else {
        title = `${section.querySelector('h1').innerHTML}`;
      }
      if  (section.querySelector('.subtitle')?.innerHTML.length > 0) {
        title = `${title}. ${section.querySelector('.subtitle').innerHTML}`
      }
      this.noteWrapper.insertAdjacentHTML('beforeend', `<h2>${title}</h2>`);
      this.noteWrapper.insertAdjacentHTML('beforeend', section.querySelector('.footnotes').innerHTML);
     
      // section.querySelector('.footnotes').remove();
    })
    console.log(this.noteWrapper);
    content.querySelector('section.biblio').insertAdjacentElement('afterend', this.noteWrapper);
  } 
  // find a place to put the content, i would say after the index  

}

Paged.registerHandlers(noteToEnd);
