function handleLinkClick(event) {
  // Check if Ctrl (Windows/Linux) or Command (Mac) is pressed
  if (event.ctrlKey || event.metaKey) {
    // Perform your custom behavior here
    console.log("Ctrl or Command key was pressed when clicking the link.");

    // do the right thing
  } else {
    event.preventDefault();
    // change the url and stay in the calendar page
    window.location.hash = `#${event.target.closest("a").dataset.steleid}`;
  }
}

window.addEventListener("load", function (e) {
  //change url for all the catalog on load
  // update all the url to work in the same place

  document.querySelectorAll(".catalog-entry a").forEach((a) => {
    // (check if cmd / ctrl is keydown)

    // a.dataset.localurl = `#${a.dataset.steleid}`;
    // a.href = `#${a.dataset.steleid}`;
    a.addEventListener("click", handleLinkClick);
  });

  if (
    window.location.hash.includes("#stele") &&
    document.querySelector(window.location.hash)
  ) {
    document.querySelector("article").classList.add("showstele");

    // select the right block
    document.querySelector(".selected")?.classList.remove("selected");

    document
      .querySelector(`#${window.location.hash.split("#stele-")[1]}`)
      .classList.add("selected");

    // if (!isScrolledIntoView(document.querySelector(".selected"))) {
    //   document
    //     .querySelector(".selected")
    //     .scrollIntoView({ behavior: "smooth" });
    // }

    document.querySelector("#openSeaDragon-wrapper").classList.remove("hide");
    viewer.open(
      `${document.querySelector(".selected img").dataset.deepzoomurl}.dzi`,
    );

    // set the next prev stele
    setPrevNextStele(
      `#${document.querySelector(window.location.hash.split("#stele-")[1])}`,
    );
  }
});

function setPrevNextStele() {
  var selectedItem = document.querySelector(".selected");

  // Find all items
  var items = document.querySelectorAll(".catalog-entry");

  // Find previous visible item
  var prevVisibleItem = getPreviousVisibleSibling(selectedItem);

  // Find next visible item
  var nextVisibleItem = getNextVisibleSibling(selectedItem);

  // Update the previous link
  var prevLink = document.querySelector(".previousInZoom");
  if (prevVisibleItem) {
    var prevLinkHref = `#stele-${prevVisibleItem.id}`;
    prevLink.setAttribute("href", prevLinkHref);
    prevLink.classList.remove("hide");
  } else {
    prevLink.classList.add("hide");
  }

  // Update the next link
  var nextLink = document.querySelector(".nextInZoom");
  if (nextVisibleItem) {
    // var nextLinkHref = nextVisibleItem.querySelector("a").getAttribute("href");
    var nextLinkHref = `#stele-${nextVisibleItem.id}`;
    nextLink.setAttribute("href", nextLinkHref);
    nextLink.classList.remove("hide");
  } else {
    nextLink.classList.add("hide");
  }
}

function getPreviousVisibleSibling(element) {
  var sibling = element.previousElementSibling;
  while (sibling) {
    if (window.getComputedStyle(sibling).display !== "none") {
      return sibling;
    }
    sibling = sibling.previousElementSibling;
  }
  return null;
}

function getNextVisibleSibling(element) {
  var sibling = element.nextElementSibling;
  while (sibling) {
    if (window.getComputedStyle(sibling).display !== "none") {
      return sibling;
    }
    sibling = sibling.nextElementSibling;
  }
  return null;
}

function setNextPrevStele() {
  const selected = document.querySelector(".selected");
  const stelelist = [...document.querySelectorAll(".is-selected")];

  // hide the link and only show em if needed
  document.querySelector(".previousInSelection")?.classList.add("hide");
  document.querySelector(".nextInSelection")?.classList.add("hide");

  document.querySelector(".previousInZoom")?.classList.add("hide");
  document.querySelector(".nextInZoom")?.classList.add("hide");

  // get next and prev from the stelelist
  let next = stelelist[stelelist.indexOf(selected) + 1];
  if (next) {
    document.querySelector(".next")?.classList.remove("next");
    next.classList.add("next");
    // document.querySelector(".nextInSelection").classList.remove("hide");
    // document.querySelector(".nextInSelection").href = `#stele-${next.id}`;
    document.querySelector(".nextInZoom").classList.remove("hide");
    console.log(document.querySelector(".nextInZoom"));
    console.log(document.querySelector(".prevInZoom"));
    document.querySelector(
      ".nextInZoom",
    ).href = `#stele-${next.dataset.steleid}`;
  }

  let prev = stelelist[stelelist.indexOf(selected) - 1];
  if (prev) {
    document.querySelector(".prev")?.classList.remove("next");
    prev?.classList.add("prev");
    // document.querySelector(".previousInSelection").classList.remove("hide");
    // document.querySelector(".previousInSelection").href = `#stele-${prev.id}`;
    document.querySelector(".previousInZoom").classList.remove("hide");
    document.querySelector(
      ".previousInZoom",
    ).href = `#stele-${next.dataset.steleid}`;
  }
  // set url links for previous and next
}

// on window url/hash change set the stele selected and the prev and next

// setnextprev  only when an item is selected

// the full work

// query selector next/prev to link to next/prev in selection
// add number of results between prev and next
// document.querySelector(".")
//
//
// console.log(window)
// console.log(window.location)

window.addEventListener("hashchange", (event) => {
  if (
    event.newURL.includes("#stele") &&
    document.querySelector(window.location.hash)
  ) {
    document.querySelector("article").classList.add("showstele");

    // select the right block
    document.querySelector(".selected")?.classList.remove("selected");

    document
      .querySelector(`#${event.newURL.split("#stele-")[1]}`)
      .classList.add("selected");

    // if (!isScrolledIntoView(document.querySelector(".selected"))) {
    //   document
    //     .querySelector(".selected")
    //     .scrollIntoView({ behavior: "smooth" });
    // }

    // set the next prev stele
    setPrevNextStele(
      `#${document.querySelector(event.newURL.split("#stele-")[1])}`,
    );
    viewer.open(
      `${document.querySelector(".selected img").dataset.deepzoomurl}.dzi`,
    );
  } else {
    document.querySelector(".showstele")?.classList.remove("showstele");
  }
});

// Function to listen to left and right arrow keys
function listenToArrowKeys() {
  window.addEventListener("keydown", function (event) {
    const selected = document.querySelector(".selected");
    const stelelist = [...document.querySelectorAll(".is-selected")];
    let next = stelelist[stelelist.indexOf(selected) + 1];
    let prev = stelelist[stelelist.indexOf(selected) - 1];

    // Check if the pressed key is right arrow (keyCode 37) or left arrow (keyCode 39)
    if (event.keyCode === 39) {
      if (prev) {
        prev?.classList.add("prev");
        document.querySelector(".previousInSelection").classList.remove("hide");
        document.querySelector(
          ".previousInSelection",
        ).href = `#stele-${prev.id}`;
      }
      // Your code for handling right arrow key press goes here
    } else if (event.keyCode === 37) {
      if (next) {
        next.classList.add("next");
        document.querySelector(".nextInSelection")?.classList.remove("hide");
        document.querySelector(".nextInSelection").href = `#stele-${next.id}`;
      }
      // Your code for handling left arrow key press goes here
    }

    window.location.hash =
      document.querySelector(".selected a")?.dataset.steleid;
  });
}

function isScrolledIntoView(el) {
  var rect = el.getBoundingClientRect();
  var elemTop = rect.top;
  var elemBottom = rect.bottom;

  // Only completely visible elements return true:
  var isVisible = elemTop >= 0 && elemBottom <= window.innerHeight;
  // Partially visible elements return true:
  //isVisible = elemTop < window.innerHeight && elemBottom >= 0;
  return isVisible;
}
