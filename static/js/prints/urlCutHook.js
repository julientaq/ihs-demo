class urlcut extends Paged.Handler {
  constructor(chunker, polisher, caller) {
    super(chunker, polisher, caller);
  }
  beforeParsed(content) {
    console.log("je coupe bien dans les url");
    //add wbr to / in links
    // transformed to add ZERO WIDTH SPACE (break opportunity) &#x200B;
    const links = content.querySelectorAll("a");
    links.forEach((link) => {
      if (link.classList.contains("dontcut")) return;
      // Rerun to avoid large spaces. Break after a colon or a double slash (//) or before a single slash (/), a tilde (~), a period, a comma, a hyphen, an underline (_), a question mark, a number sign, or a percent symbol.
      const content = link.textContent;
      if (!content.startsWith("http") && !content.startsWith("ftp")) return;
      // console.log("lien sans http ni ftp");

      let printableUrl = content.replace(/\/\//g, "//\u200B");
      // put wbr around allContent.
      //printableUrl = printableUrl.replace(/(\/|\~|\-|\=|\,|\_|\?|\#|\&|\;|\%)/g, "$1\u003Cwbr\u003E");
      printableUrl = printableUrl.replace(
        /(\/|\~|\-|\=|\,|\_|\?|\#|\&|\;|\%)/g,
        "$1\u003Cwbr\u003E",
      );
      printableUrl = printableUrl.replace(/\./g, ".\u200B");
      link.setAttribute("data-print-url", printableUrl);
      link.innerHTML = printableUrl;
    });
  }
}
Paged.registerHandlers(urlcut);
