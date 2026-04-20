// This plugin add a wrapper around the images to allow their move

let controls = `<aside style="display:none; position:fixed" class="controls drag">
                <div class="move"> <svg class="svg-icon" viewBox="0 0 20 20">
							<path d="M17.592,8.936l-6.531-6.534c-0.593-0.631-0.751-0.245-0.751,0.056l0.002,2.999L5.427,9.075H2.491c-0.839,0-0.162,0.901-0.311,0.752l3.683,3.678l-3.081,3.108c-0.17,0.171-0.17,0.449,0,0.62c0.169,0.17,0.448,0.17,0.618,0l3.098-3.093l3.675,3.685c-0.099-0.099,0.773,0.474,0.773-0.296v-2.965l3.601-4.872l2.734-0.005C17.73,9.688,18.326,9.669,17.592,8.936 M3.534,9.904h1.906l4.659,4.66v1.906L3.534,9.904z M10.522,13.717L6.287,9.48l4.325-3.124l3.088,3.124L10.522,13.717z M14.335,8.845l-3.177-3.177V3.762l5.083,5.083H14.335z"></path>
						</svg></div>
                <div class="preview">
                <div class="minimap"></div>
                <img  />
                </div>

                <label for="objectFit">object-fit</label>
                
                <select id="objectFit" name="objectFit"> 
                    <option value="cover">cover</option>
                    <option value="contain">contain</option>
                    <option value="auto">auto</option>
                </select> 
                
                <div id="subcontrols">
                <label for="imgX">horizontal</label>
        <input id="imgX" type="range" name="imgX" max="800" min="-800" step="1">
        <label for="imgY">vertical</label>
        <input id="imgY" type="range" name="imgY" max="800" min="-800" step="1">
        <label for="scale">scale</label>
        <input id="scale" type="range" name="scale" min="0"  max="500" step="1">
     </div>
        
        <button class="reset">Center</button>
        
        
        <pre id="cssoutput">css will appear here</pre>
        <button id="copy">copy to clipboard</button> 


        <button class="close">close</button>
        

        </aside>`;

function createControls() {
  document.body.insertAdjacentHTML("afterbegin", controls);
}

function showControls() {
  document.querySelector(".controls").style.display = "block";
}

function hideControls() {
  document.querySelector(".controls").style.display = "none";
  document.querySelector(".editImg").classList.remove("editImg");
}

function translateValueToPercentage(value, direction) {
  if (unit(value) == "%") {
    value = parseFloat(value);
  } else if (unit(value) == "px") {
    value = percentage(parseFloat(value), direction);
  } else {
    value = 0;
  }
  return value;
}

function translatePercentageToValue(value, direction) {
  if (unit(value) == "%") {
    value = parseFloat(value);

    resultCalc(parseFloat(value), direction);
  } else if (unit(value) == "px") {
    value = parseFloat(value);
  } else {
    value = 0;
  }
  return value;
}

function copyToClip(text) {
  navigator.clipboard
    .writeText(text)
    .then(() => {
      console.log("Text copied to clipboard");
    })
    .catch((err) => {
      console.log("Error in copying text: ", err);
    });
}

function getImageData(img) {
  let imgX, imgY, objectFit, scale;

  let subcontrols = document.querySelector("#subcontrols");

  // get values of each image and add the editor class
  img.classList.add("editImg");

  // get all the css values of the img
  styles = window.getComputedStyle(img);

  // check if image already got the values

  imgX = `${translatePercentageToValue(styles.getPropertyValue("--imgX"))}`;
  imgY = `${translatePercentageToValue(styles.getPropertyValue("--imgY"))}`;

  //find positions

  let positions = styles.backgroundSize;

  // set object fit
  if (positions == "contain") {
    objectFit = "contain";
    subcontrols.style.display = "none";
  } else if (positions == "cover") {
    objectFit = "cover";
    subcontrols.style.display = "none";
  } else {
    subcontrols.style.display = "block";
    // console.log(`auto`)
    objectFit = "auto";

    scale = translateValueToPercentage(
      positions.split(" ")[0],
      parseFloat(styles.width)
    );
    // console.log(`scale`, scale)
  }

  let imgSrc = img.querySelector("img").src;

  return {
    imgID: img.id,
    imgX: imgX,
    imgY: imgY,
    objectFit: objectFit,
    imgScale: scale,
    imgSrc: imgSrc,
  };
}

function fillControls(data) {
  document
    .querySelector(".controls .preview")
    .style.setProperty("--imgX", `${data.imgX}px;`);
  document
    .querySelector(".controls .preview")
    .style.setProperty("--imgY", `${data.imgY}px;`);
  document.querySelector(".controls .preview img").src = data.imgSrc;
  document.querySelector(".controls").dataset.imgid = data.imgID;
  document.querySelector("#imgX").value = data.imgX;
  document.querySelector("#imgY").value = data.imgY;
  document.querySelector("#objectFit").value = data.objectFit;
  document.querySelector("#scale").value = data.imgScale;
}

function resultCalc(partialValue, totalValue) {
  return (totalValue * partialValue) / 100;
}

function percentage(partialValue, totalValue) {
  return (100 * partialValue) / totalValue;
}

function unit(value) {
  // get the unit and value from
  // from https://github.com/jamen/css-get-unit
  var len = value.length;
  if (!value || !len) return null;

  var i = len;
  while (i--) if (!isNaN(value[i])) return value.slice(i + 1, len) || null;

  return null;
}

function updateHandler(handler) {
  let imgid = document.querySelector(".controls").dataset.imgid;
  imgToChange = document.querySelector(`#${imgid}`);

  let objectFit = document.querySelector("#objectFit");
  let scale = document.querySelector("#scale");
  let imgX = document.querySelector("#imgX");
  let imgY = document.querySelector("#imgY");

  imgX.addEventListener("input", function () {
    imgToChange.style.setProperty("--imgX", `${this.value}px`);
    updateCSS(imgid, imgX.value, imgY.value, objectFit.value, scale.value);
  });
  imgY.addEventListener("input", function () {
    imgToChange.style.setProperty("--imgY", `${this.value}px`);
    updateCSS(imgid, imgX.value, imgY.value, objectFit.value, scale.value);
  });

  scale.addEventListener("input", function () {
    if (objectFit.value == "auto") {
      imgToChange.style.setProperty("--objectFit", `${this.value}%`);
    }
    updateCSS(imgid, imgX.value, imgY.value, objectFit.value, scale.value);
  });

  objectFit.addEventListener("input", function () {
    if (objectFit.value == "cover" || objectFit.value == "contain") {
      imgToChange.style.setProperty("--objectFit", `${this.value}`);
      imgToChange.style.setProperty("--imgX", `unset`);
      imgToChange.style.setProperty("--imgY", `unset`);
      fillControls(getImageData(imgToChange));
      // updateCSS(imgid, imgX.value, imgY.value, objectFit.value, scale.value)
    } else {
      imgToChange.style.setProperty("--objectFit", `${scale.value}%`);
      fillControls(getImageData(imgToChange));
      // updateCSS(imgid, imgX.value, imgY.value, objectFit.value, scale.value)
    }
    updateCSS(imgid, imgX.value, imgY.value, objectFit.value, scale.value);
  });

  scale.addEventListener("input", function () {
    imgToChange.style.setProperty("--imgScale", `${this.value}`);
    updateCSS(imgid, imgX.value, imgY.value, objectFit.value, scale.value);
  });

  document.querySelector(".reset").addEventListener("click", function () {
    imgToChange.style.setProperty("--imgX", `unset`);
    imgToChange.style.setProperty("--imgY", `unset`);
    imgToChange.style.setProperty("--scale", `150%`);
    updateCSS(imgid, imgX.value, imgY.value, objectFit.value, scale.value);
    fillControls(getImageData(imgToChange));
  });
  updateCSS(imgid, imgX.value, imgY.value, objectFit.value, scale.value);
}

function updateCSS(imgid, imgX, imgY, objectFit, scale) {
  let positions;
  if (objectFit == "auto") {
    positions = `--imgX: ${imgX}px;
--imgY: ${imgY}px; 
--objectFit: ${scale}%`;
  } else {
    positions = `--objectFit: ${objectFit};`;
  }
  document.querySelector("#cssoutput").innerHTML = `#${
    document.querySelector(".controls").dataset.imgid
  } {
${positions != undefined ? positions : ""}
}`;
}

// function move() {
//   interact(".drag")
//     .draggable({
//       inertia: false,
//       onmove: function (event) {
//         var target = event.target,
//           // keep the dragged position in the data-x/data-y attributes
//           x = (parseFloat(target.getAttribute("data-x")) || 0) + event.dx,
//           y = (parseFloat(target.getAttribute("data-y")) || 0) + event.dy;

//         // translate the element
//         target.style.webkitTransform = target.style.transform =
//           "translate(" + x + "px, " + y + "px)";

//         // update the position attributes
//         target.setAttribute("data-x", x);
//         target.setAttribute("data-y", y);
//       },
//       onend: function (event) {
//         console.log(event);
//       },
//     })
//     .allowFrom(".move");
// }

class imageMover extends Paged.Handler {
  constructor(chunker, polisher, caller) {
    super(chunker, polisher, caller);
  }

  afterParsed(content) {
// fait dans le  main hooks!

    // content.querySelectorAll(".imageMover").forEach((img, imgNum) => {
    //   const wrapper = document.createElement("div");
    //   wrapper.classList.add("img-wrap");
    //   wrapper.id = `wrap-imag-${imgNum}`;
    //   wrapper.style.backgroundImage = `url(${img.src})`;
    //   img.insertAdjacentElement("beforebegin", wrapper);
    //   wrapper.insertAdjacentElement("afterbegin", img);
    // });
  }

  afterRendered(pages) {
    createControls();
    // move();



        document.querySelectorAll('.imageMover').forEach((img) => {
          const wrapper = document.createElement("div");
          wrapper.classList.add("img-wrap");
          wrapper.id = `wrap-imag-${img.id}`;
          wrapper.style.backgroundImage = `url(${img.src})`;
          img.insertAdjacentElement("beforebegin", wrapper);
          wrapper.insertAdjacentElement("afterbegin", img);
    });
    //move in the image mover et pas dans le beforeParsed/afterParsed


    document.querySelectorAll(".img-wrap").forEach((imgWrap, num) => {
      imgWrap.setAttribute("data-id", imgWrap.id);
      if (!imgWrap.querySelector('img')) {
        //if it’s an empty wrap
        return
      }
      let styles = window.getComputedStyle(imgWrap.querySelector("img"));
      imgWrap.style.width = styles.width;
      imgWrap.style.height = styles.height;
      imgWrap.querySelector("img").style.display = "none";
      // duplicate image background

      imgWrap.addEventListener("click", function () {
        document
          .querySelector(".close")
          .addEventListener("click", hideControls);
        showControls();
        fillControls(getImageData(this));
        updateHandler();
      });
    });
    document.querySelector("#copy").addEventListener("click", function () {
      copyToClip(document.querySelector("#cssoutput").innerHTML);
    });
  }
}
Paged.registerHandlers(imageMover);
