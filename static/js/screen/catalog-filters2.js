document.getElementById("applyFilters").addEventListener("click", function () {
  // Get the selected values
  var selectedMotif = document.getElementById("motifSelector").value;
  var selectedMission = document.getElementById("missionSelector").value;

  // Get all the catalogue entries
  var catalogueEntries = document.querySelectorAll(".catalog-entry");

  // Remove the highlight class from all entries
  catalogueEntries.forEach(function (entry) {
    entry.classList.remove("highlighted");
  });

  // Add the highlight class to the entries that match the selected filters
  catalogueEntries.forEach(function (entry) {
    var motif = entry.getAttribute("data-filters-motif");
    var mission = entry.getAttribute("data-filters-mission");

    if (
      (selectedMotif && motif.includes(selectedMotif)) ||
      (selectedMission && mission.includes(selectedMission))
    ) {
      entry.classList.add("highlighted");
    }
  });
});
