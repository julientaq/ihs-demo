const searchInput = document.querySelector("#searchInput");
const searchIcon = document.querySelector("#searchIcon");
let content;

if (document.querySelector("template")) {
  content = document.querySelector("template").innerHTML;
} else {
  const template = document.createElement("template");
  template.innerHTML = document.querySelector("main").innerHTML;
}
const resultSpace = document.querySelector(".results");
let queryList = new Set();
searchInput.addEventListener("change", search);
searchIcon.addEventListener("click", search);

let result = document.createElement("div");

// button used to store previous queries
document
  .querySelector(".previousSearch")
  .addEventListener("click", function (event) {
    if (event.target.className.includes("previousQuery")) {
      searchInput.value = event.target.textContent;

      search();
    }
    if (event.target.className == "clearPrevious") {
      queryList.clear();
      this.innerHTML = `<button class="clearPrevious">Supprimer les précédentes recherches</button>`;
      // resultSpace.innerHTML = `<p>Merci de rechercher un terme (2 caractères minimum).</p>`
    }
  });

// if one expression word search
function search() {
  result.innerHTML = "";
  //   empty  resultSpace
  resultSpace.innerHTML = "";

  //   split search with ,
  let searches = searchInput.value.trim().split(/\s?,\s?/);

  //select the radio button group andor
  const andor = document.querySelectorAll('input[name = "andor"]');
  let andorResult = "";
  //for each radio button in andor
  andor.forEach((radioButton) => {
    //find the checked radioButton
    if (radioButton.checked) {
      //assign the id of the checked radio button to andorResult
      andorResult = radioButton.id;
    }
  });
  // 1. if andorResult is and
  //     - then do the search for all searches
  //     - can use foreach here
  // 2. else (andorResult is or)
  //     - search until there is a non-empty result for a search
  //     - stop search as soon as the result for 1 search is found
  //     - can't use foreach here since foreach runs for all elements,
  //      it's a function not a loop, so we can't break out of it
  // 3.  to fix:
  //       - check the element in context link
  //       - search the path of the result so that we can add
  //        documentation/examples/journal in search result or
  //        create a tag in the template and access it

  //   for each experssion search
  searches.forEach((query, index) => {
    let regex = new RegExp(`(${query})`, "gis");
    // update list of previous searches
    if (queryList.has(query)) {
      document.querySelectorAll(`.previousQuery`).forEach((previous) => {
        if (previous.textContent == query) {
          previous.classList.add("multiple");

          previous.dataset.searched
            ? (previous.dataset.searched =
                parseInt(previous.dataset.searched, 10) + 1)
            : (previous.dataset.searched = 2);
        }
      });
    } else {
      document
        .querySelector(".previousSearch")
        .insertAdjacentHTML(
          "afterbegin",
          `<button class="previousQuery">${query}</button>`,
        );
      queryList.add(query);
    }

    //mark results
    // if first entry
    if (!result.innerHTML.length > 0) {
      console.log(result);
      result.innerHTML = content
        .replaceAll("&nbsp;", " ")
        .replaceAll(regex, `<mark class=query-${index}>$1</mark>`);
    } else {
      // mark results
      // following entries
      result.innerHTML = result.innerHTML
        .replaceAll("&nbsp;", " ")
        .replaceAll(regex, `<mark class=query-${index}>$1</mark>`);
    }
  });

  document.querySelector(".searchNoResult").style.display = "block";
  result.querySelectorAll(".data").forEach((section, index) => {
    if (section.querySelectorAll("mark").length > 0) {
      document.querySelector(".searchNoResult").style.display = "none";
    }
    if (section.querySelector("mark")) {
      let searchResultWrap = document.createElement("div");
      searchResultWrap.classList.add("search-result");

      if (section.dataset.homeUrl) {
        searchResultWrap.insertAdjacentHTML(
          "beforeend",
          `<h3 class="search-title-text"><em>in</em> <span class="search-title">${
            section.querySelector("h1")
              ? section.querySelector("h1").innerHTML
              : ""
          }</span> <small classs="name"> ${
            section.dataset.homeUrl ? section.dataset.homeUrl : ""
          }</small></h3>`,
        );
      }
      section.querySelectorAll("mark").forEach((mark) => {
        let markParent;
        if (mark.closest(".footnote-item")) {
          markParent = mark.closest(".footnote-item");
        } else {
          markParent = mark.closest(
            "tr, p, figure, table, blockquote, h2, h3, h1, li",
          );
        }
        if (markParent && markParent.dataset.done != "true") {
          let markparentID = markParent.id;

          // markparentID = markparentID.replace('</mark>', "");

          // if(markparentID)
          markParent.insertAdjacentHTML(
            "beforeend",
            `<a target="_blank" href="${section.dataset.homeUrl
              .replace(/<mark class=query-\d>/, "")
              .replace(`</mark>`, ``)}index.html#${markparentID

              .replace(/<mark class=query-\d>/, "")
              .replace(
                `</mark>`,
                "",
              )}"><span class="icon">→</span> voir l’élément en contexte</a>`,
          );
          markParent.dataset.done = "true";
        }

        if (document.querySelector("#or").checked) {
        } else if (markParent) {
          // markParent.classList.add('result');
          let resultatone = document.createElement("div");
          resultatone.classList.add("result");
          resultatone.innerHTML = markParent.outerHTML;
          // markParent = `<div class="result">${markParent.outerHTML}</div>`
          searchResultWrap.insertAdjacentElement("beforeend", resultatone);

          resultSpace.insertAdjacentElement("beforeend", searchResultWrap);
        }
      });
    }
  });
  let resultNumber = document.querySelectorAll("mark").length;
  if (resultNumber < 1) return false;
  document
    .querySelector(".results")
    .insertAdjacentHTML(
      "afterbegin",
      `<p class="resultnum">Nous avons trouvé ${resultNumber} résultats</p>`,
    );
}

function minTwoDigits(n) {
  return (n < 10 ? "0" : "") + n;
}

// this is old
// const searchInput = document.querySelector('#searchInput')
// const ul_searchResults = document.querySelector('#results')
// const template = document.querySelector('.content')
// const annotator = new TextAnnotator({content: document.querySelector('.content').innerHTML})

// searchInput.addEventListener('change', () => {
//   showFound(searchInput.value);
// })

function showFound(items) {
  let highlightIndexes = annotator.searchAll(items);
  if (highlightIndexes.length) {
    template.innerHTML = annotator.highlightAll(highlightIndexes, {
      highlightTagName: "mark",
    });
  }
}
