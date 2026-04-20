String.prototype.equalsIgnoreCase = function (compareString) {
  return (
    this.toUpperCase().replace(/\s+/g, "") ===
    compareString.toUpperCase().replace(/\s+/g, "")
  );
};

// create all the open sea dragon element on load
document.querySelectorAll(".catalog-entries img").forEach((el) => {
  el.addEventListener("click", function (e) {
    if (el.classList.contains("selected-img")) {
      // document.querySelector("#openSeaDragon-wrapper").classList.add("hide");
      el.classList.remove("selected-img");
    } else {
      document.querySelector("#openSeaDragon-wrapper").classList.remove("hide");
      el.classList.add("selected-img");
    }
    viewer.open(`${el.dataset.deepzoomurl}.dzi`);
  });
});
// create all the open sea dragon element on load
document
  .querySelectorAll(
    ".insertedFigure img, .cat-images img, .stele-single-img img",
  )
  .forEach((el) => {
    el.addEventListener("click", function (e) {
      if (el.classList.contains("selected-img")) {
        document.querySelector("#openSeaDragon-wrapper").classList.add("hide");
        el.classList.remove("selected-img");
      } else {
        document
          .querySelector("#openSeaDragon-wrapper")
          .classList.remove("hide");
        el.classList.add("selected-img");
      }

      if (e.target.tagName == "IMG") {
        // console.log(el.dataset.deepzoomurl)
        viewer.open(`${el.dataset.deepzoomurl}.dzi`);
      } else if (el.className == "insert-figure-here") {
        viewer.open(`${el.dataset.deepzoomurl}.dzi`);
      }
    });
  });

document.querySelectorAll(".insert-figure-here").forEach((el) => {
  el.addEventListener("click", function (event) {
    if (event.target.classList.contains("selected-img")) {
      document.querySelector(".selected-img").classList.remove("selected-img");
      document.querySelector("#openSeaDragon-wrapper").classList.add("hide");
    } else {
      document.querySelector(".selected-img")?.classList.remove("selected-img");
      document.querySelector("#openSeaDragon-wrapper").classList.remove("hide");
      event.target.classList.add("selected-img");
    }
    viewer.open(`${event.target.dataset.deepzoomurl}.dzi`);
  });
});

// turn off
document.querySelector("#modal-close")?.addEventListener("click", function () {
  document.querySelector(".selected-img").classList.remove("selected-img");
  document.querySelector("#openSeaDragon-wrapper").classList.add("hide");
});

document.querySelector("#pushright")?.addEventListener("click", function () {
  this.closest("#openSeaDragon-wrapper").className = "showright";
});

document.querySelector("#pushleft")?.addEventListener("click", function () {
  this.closest("#openSeaDragon-wrapper").className = "showleft";
});
document
  .querySelector("#openSeaDragon-wrapper #pushtop")
  .addEventListener("click", function () {
    this.closest("#openSeaDragon-wrapper").classList.toggle("fullpage");
  });

// https://github.com/openseadragon/openseadragon/issues/1251
let images = document.querySelectorAll(".insertedFigure img, .cat-images img");

let imageList = [];

images.forEach((img) => {
  imageList.push(`${img.dataset.deepzoomurl}.dzi`);
});
// console.log(imageList)

// add a modal element with open sea dragon ready
// on click, show the file inside open sea dragon and the image
// add a close button to get back to the rest of the content
//

//one day → https://codepen.io/imoskvin/pen/yOXqvO
OpenSeadragon.setString("Tooltips.ZoomOut", "Zoom arrière");
OpenSeadragon.setString("Tooltips.ZoomIn", "Zoom avant");

var viewer = OpenSeadragon({
  id: "openSeaDragon",
  // toolbar: "toolbar",
  maxZoomPixelRatio: 5,
  prefixUrl: "./openseadragon/images/",
  tileSources: imageList,
  // sequenceMode: true,
  zoomInButton: "dsd-zoom-in",
  zoomOutButton: "dsd-zoom-out",
  homeButton: "dsd-home",
  fullPageButton: "dsd-full-page",
  // nextButton:     "dsd-next",
  // previousButton: "dsd-previous",
});

window.onload = function () {
  document.querySelectorAll(".insert-figure-here").forEach((imgLink) => {
    let possibles = document.querySelectorAll(".fig-number");

    for (let possible of possibles) {
      if (imgLink.innerText.equalsIgnoreCase(possible.innerText)) {
        // console.log('possible:', possible)

        imgLink.dataset.deepzoomurl = possible
          .closest("figure")
          .querySelector("img").dataset.deepzoomurl;
      }
    }
  });
};
