class urlSwitcher extends Paged.Handler {

  constructor(chunker, polisher, caller) {
    super(chunker, polisher, caller);
    // basse def
    // this.imgURL = 'http://louvrefiles.zerlo.com/velour/images_optimisees-RVB-LR'
    // haute def
    // this.imgURL = 'http://louvrefiles.zerlo.com/velour/1200'
  }

  beforeParsed(content) {
    if(!this.imgURL) {return}
    console.log('change img url')
    content.querySelectorAll('img').forEach(img => { 
      if(img.classList.contains('local')) return
      console.log(img.src);
         img.src = this.imgURL + "/" + img.src.split("/")[img.src.split("/").length -  1];
    })
  } 
  // find a place to put the content, i would say after the index  

}

Paged.registerHandlers(urlSwitcher);
