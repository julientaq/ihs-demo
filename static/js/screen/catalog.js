// (if we want to keep open in new tab to the page, then we need to only update the url on click)

var catalogueEntries = document.querySelectorAll(".catalog-entry");

document.addEventListener("DOMContentLoaded", function () {
  // Function to get URL parameters
  function getUrlParameter(name) {
    name = name.replace(/[\[]/, "\\[").replace(/[\]]/, "\\]");
    var regex = new RegExp("[\\?&]" + name + "=([^&#]*)");
    var results = regex.exec(location.search);
    return results === null
      ? null
      : decodeURIComponent(results[1].replace(/\+/g, " "));
  }

  // Function to update the URL parameters
  function updateUrlParams(param, value) {
    var url = new URL(window.location);
    if (value === "all") {
      url.searchParams.delete(param);
    } else {
      url.searchParams.set(param, value);
    }
    window.history.replaceState({}, "", url);
  }

  // Function to enable/disable motif options based on visible entries
  function updateMotifSelector() {
    var visibleMotifs = new Set();
    if (document.querySelector("#missionSelector").value == "all") {
      document.querySelectorAll("#motifSelector option").forEach((el) => {
        el.style.display = "unset";
        el.removeAttribute("disabled");
      });
      updateVisibleSteleCount();
      return;
    }

    catalogueEntries.forEach(function (entry) {
      // if(entry.classList.contains("highlighted-mission") {}
      if (
        entry.dataset.filtersMission ==
        document.querySelector("#missionSelector").value
      ) {
        var motifs = entry
          .getAttribute("data-filters-motif")
          .split(";")
          .map((m) => m.trim());
        motifs.forEach(function (motif) {
          visibleMotifs.add(motif);
        });
      }
    });

    // Enable/disable options based on visible motifs
    var options = motifSelector.options;
    for (var i = 0; i < options.length; i++) {
      if (options[i].value === "all" || visibleMotifs.has(options[i].value)) {
        options[i].disabled = false;
        options[i].style.display = "unset";
      } else {
        options[i].disabled = true;
        options[i].style.display = "none";
      }
    }
    updateVisibleSteleCount();
    console.log(document.querySelectorAll("select"));
    document.querySelectorAll("select").forEach((sel) => setActiveForm(sel));
  }

  // Get motif and mission from URL parameters if available
  var urlMotif = getUrlParameter("motif");
  var urlMission = getUrlParameter("mission");

  // Set the selectors based on URL parameters
  var motifSelector = document.getElementById("motifSelector");
  var missionSelector = document.getElementById("missionSelector");

  if (urlMotif) {
    motifSelector.value = urlMotif;
  }
  if (urlMission) {
    missionSelector.value = urlMission;
  }

  // Get the selected values
  var selectedMotif = motifSelector.value;
  var selectedMission = missionSelector.value;

  // Get all the catalogue entries
  var catalogueEntries = document.querySelectorAll(".catalog-entry");

  function applyFilters() {
    // Remove the highlight classes from all entries
    catalogueEntries.forEach(function (entry) {
      entry.classList.remove("highlighted-motif");
      entry.classList.remove("highlighted-mission");
      entry.style.display = "none";
    });

    // Show all entries if both filters are 'all'
    if (selectedMotif === "all" && selectedMission === "all") {
      catalogueEntries.forEach(function (entry) {
        entry.style.display = "block";
      });
      updateMotifSelector();
      updateVisibleSteleCount();
      return;
    }

    // Add the highlight classes to the entries that match the selected filters
    catalogueEntries.forEach(function (entry) {
      var motifs = entry
        .getAttribute("data-filters-motif")
        .split(";")
        .map((m) => m.replace("(?)", "").replace("*", "").trim());
      var mission = entry.getAttribute("data-filters-mission");
      var matchesMotif =
        selectedMotif === "all" ||
        motifs.some((r) => selectedMotif.split(",").includes(r));
      var matchesMission =
        selectedMission === "all" || mission == selectedMission;

      if (matchesMotif && matchesMission) {
        entry.style.display = "block";
        if (selectedMotif !== "all" && motifs.includes(selectedMotif)) {
          entry.classList.add("highlighted-motif");
        }
        if (selectedMission !== "all" && mission.includes(selectedMission)) {
          entry.classList.add("highlighted-mission");
        }
      }
    });

    // Update motif selector based on visible entries
    updateMotifSelector();
    updateVisibleSteleCount();
  }

  // Initial filter application on content load
  applyFilters();
  updateTitle();

  // Update URL parameters when selectors change
  motifSelector.addEventListener("change", function () {
    selectedMotif = motifSelector.value;
    updateUrlParams("motif", selectedMotif);
    document.querySelector(".selected")?.classList.remove("selected");
    applyFilters();
    setActiveForm(motifSelector);
    // dont select the first stele
    // selectFirstStele();
    updateVisibleSteleCount();
  });

  function selectFirstStele() {
    let caillou = document.querySelector(
      `.catalog-entry[style*="display: block"]`,
    );

    if (caillou) {
      caillou.classList.add("selected");
      window.location.hash = `stele-${caillou.id}`;
    }
  }

  missionSelector.addEventListener("change", function () {
    selectedMission = missionSelector.value;
    updateUrlParams("mission", selectedMission);
    setActiveForm(missionSelector);
    document.querySelector(".selected")?.classList.remove("selected");
    applyFilters();
    updateTitle();
    // selectFirstStele();
    updateVisibleSteleCount();
  });

  document.querySelector("#reset-filter").addEventListener("click", (e) => {
    document.querySelector("#missionSelector").value = "all";
    document.querySelector("#motifSelector").value = "all";
    updateUrlParams("motif", motifSelector.value);
    updateUrlParams("mission", missionSelector.value);
    document.querySelectorAll(".catalog-entry").forEach((e) => {
      e.style.display = "block";
    });
    document.querySelectorAll(".activeForm").forEach((el) => {
      el.classList.remove("activeForm");
    });

    updateVisibleSteleCount();
    updateTitle();

    updateMotifSelector();
  });
});

function getSelectedOptionText(selectElement) {
  const selectedOption = selectElement.options[selectElement.selectedIndex];
  const selectedOptionText = selectedOption.text;
  return selectedOptionText;
}

function updateTitle() {
  let title = (document.querySelector(
    "#collection-name .collection",
  ).textContent = getSelectedOptionText(
    document.querySelector("#missionSelector"),
  ));

  document.querySelector(".runninghead-title").innerHTML = `Catalogue ${
    title == "—" ? "" : `| ${title}`
  }`;
}

function updateVisibleSteleCount() {
  // if (document.querySelector("#missionSelector").value == "all") {
  //   document.querySelector("#steles-selected-count").innerHTML = `${
  //     document.querySelectorAll(".catalog-entry").length
  //   } ${visibleSteleCount == 1 ? "stèle" : "stèles"}`;
  //   return;
  // }

  var visibleSteleCount = 0;

  catalogueEntries.forEach(function (entry) {
    if (entry.style.display == "block") {
      // document.querySelector("#missionSelector").value
      visibleSteleCount++;
    }
  });
  console.log(visibleSteleCount);
  if (visibleSteleCount < 1) {
    document.querySelector("#steles-selected-count").classList.add("hide");
  } else {
    document.querySelector(
      "#steles-selected-count",
    ).innerHTML = `${visibleSteleCount} ${
      visibleSteleCount == 1 ? "stèle" : "stèles"
    }`;
    document.querySelector("#steles-selected-count").classList.remove("hide");
  }
}

//*search*/
//
let cards = document.querySelectorAll(".catalog-entry");
let cardsList = document.querySelector(".catalog-entries");

document.querySelector("#flax-search-valid")?.addEventListener("click", (e) => {
  e.preventDefault();
  // console.log("boom");
  liveSearch();
  updateVisibleSteleCount();
});
document.querySelector("#flax-search-reset")?.addEventListener("click", (e) => {
  e.preventDefault();
  document.querySelector(`#searchbox`).value = ``;
  liveSearch();
});
function liveSearch() {
  let search_query = document.querySelector("#searchbox").value;
  if (search_query.length < 1) {
    cardsList.classList.remove("searchmode");
    document.querySelectorAll(".isfound").forEach((el) => {
      el.classList.remove("isfound");
    });
    return;
  } else {
    cardsList.classList.add("searchmode");
  }
  //Use innerText if all contents are visible
  //Use textContent for including hidden elements
  for (var i = 0; i < cards.length; i++) {
    if (
      cards[i].textContent.toLowerCase().includes(search_query.toLowerCase())
    ) {
      cards[i].classList.add("is-found");
    } else {
      cards[i].classList.remove("is-found");
    }
  }
}

document.querySelector("#buttonfilter").addEventListener("click", (e) => {
  e.preventDefault();
  document.querySelector("body").classList.toggle("showfilter");
});

function setActiveForm(el) {
  if (el.value == "all") {
    el.closest("form").classList.remove("activeForm");
  } else {
    el.closest("form").classList.add("activeForm");
  }
}
