// listing of the available entries
// filter by name
let cards = document.querySelectorAll(".catalog-entry");
let cardsList = document.querySelector(".catalog-entries");

document.querySelector("#flax-search-valid")?.addEventListener("click", (e) => {
  e.preventDefault();
  liveSearch();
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

//A little delay
let typingTimer;
let typeInterval = 100;

let searchInput = document.querySelector("#searchbox");

// searchInput.addEventListener("keyup", () => {
//   clearTimeout(typingTimer);
//   typingTimer = setTimeout(liveSearch, typeInterval);
// });

// Function to update the displayed items based on selected filters
// function updateFilteredItems() {
//   // all the checked checkboxes
//   const selectedFilters = Array.from(
//     document.querySelectorAll(".filter-checkbox:checked"),
//   ).map((checkbox) => checkbox.value);
//
//   if (selectedFilters.length > 0) {
//     cardsList.classList.add("filtering");
//   } else {
//     cardsList.classList.remove("filtering");
//   }
//
//   //all the available items
//   const listItems = document.querySelectorAll(".catalog-entry");
//
//   // check if any filter is there
//   console.log(selectedFilters.length);
//   if (selectedFilters.length < 1) {
//     listItems.forEach((el) => {
//       el.classList.add("is-selected");
//     });
//
//     document.querySelector(
//       "#steles-selected-count",
//     ).innerHTML = `${listItems.length} stèles `;
//     // dont check for anything we’re good then.
//     return;
//   }
//   // for each entry
//   listItems.forEach((item) => {
//     //item is not visible unless
//     let isVisible = false;
//     // split the filters from the item
//     const itemFilters = item.dataset.filters;
//     // .split(/,|;/g);
//     /* selected filters */
//     /* check if the filters of the item contains any of the selected list */
//     selectedFilters.forEach((filter) => {
//       // document.querySelectorAll(`[data-filters*="${filter.trim()}"]`).forEach(
//       //   el=>{el.classList.add("is-selected")}
//       // );
//       if (itemFilters.includes(filter.trim())) {
//         isVisible = true;
//       }
//     });
//     if (!isVisible) item.classList.remove("is-selected");
//     else item.classList.add("is-selected");
//   });
//   document.querySelector("#steles-selected-count").innerHTML = `${document.querySelectorAll(".is-selected").length + 1
//     } stèles `;
// }

//attach listeners to buttons
// const buttonfilters = document
//   .querySelectorAll(".filtervalid")
//   .forEach((el) => {
//     el.addEventListener("click", (e) => {
//       e.preventDefault();
//       updateFilteredItems();
//     });
//   });
//
// // Attach event listeners to filter checkboxes
// const filterCheckboxes = document.querySelectorAll(".filter-checkbox");
//
// // filterCheckboxes.forEach((checkbox) => {
// //   checkbox.addEventListener("change", updateFilteredItems);
// // });
// // Initial update when the page loads
// updateFilteredItems();
//
// // document.querySelector("#resetfilter")?.addEventListener("click", (e) => {
// //   document.querySelectorAll(".filter-checkbox").forEach((box) => {
// //     box.checked = false;
// //   });
// //   updateFilteredItems();
// // });
// document.querySelector("#resetfilterbottom")?.addEventListener("click", () => {
//   document.querySelectorAll(".filter-checkbox")?.forEach((box) => {
//     box.checked = false;
//   });
//   updateFilteredItems();
// });
//
// window.liveSearch = liveSearch
//
//
//
//

document.addEventListener("DOMContentLoaded", () => {
  // Function to initialize the select elements based on URL parameters
  function initializeSelectors() {
    const urlParams = new URLSearchParams(window.location.search);

    document.querySelectorAll("select").forEach((select) => {
      const filterType = select.dataset.filtertype;
      const value = urlParams.get(filterType);
      if (value) {
        select.value = value;
      }
    });
  }

  // Function to update the filtering based on select values
  function updateFiltering() {
    const selectedValues = Array.from(document.querySelectorAll("select")).map(
      (select) => ({
        value: select.value,
        filterType: select.dataset.filtertype,
      }),
    );

    // Parse existing URL parameters
    const urlParams = new URLSearchParams(window.location.search);

    // Update URL parameters with selected values
    selectedValues.forEach(({ value, filterType }) => {
      urlParams.set(filterType, value);
    });

    // Use history.replaceState to update the URL without refreshing the page
    const newUrl = `${window.location.pathname}?${urlParams.toString()}`;
    history.replaceState(null, "", newUrl);

    const listItems = [...document.querySelectorAll(".catalog-entry")];

    // Determine if any select has the value "all"
    const hasAll = selectedValues.some(({ value }) => value === "all");

    listItems.forEach((item) => {
      item.classList.remove("is-selected");

      // Check if the item matches all selected values
      const matchesAll = selectedValues.every(
        ({ value }) => value === "all" || item.dataset.filters.includes(value),
      );

      if (matchesAll) {
        item.classList.add("is-selected");
      }
    });

    // Update the count of selected items
    if (document.querySelector("#steles-selected-count")) {
      document.querySelector("#steles-selected-count").innerHTML = `${
        document.querySelectorAll(".is-selected").length
      } stèles`;
    }

    // Update selected class
    document
      .querySelectorAll(".selected")
      .forEach((el) => el.classList.remove("selected"));
    const selected = document.querySelector(".selected");
    if (selected) {
      console.log("select", selected);
      selected.classList.add("selected");
      window.location.hash = `stele-${selected.id}`;
    }
  }

  // Set up event listeners for the select elements
  document.querySelectorAll("select").forEach((el) => {
    el.addEventListener("change", updateFiltering);
  });

  // Initialize the selectors and apply the filtering on page load
  initializeSelectors();
  updateFiltering();
});

// show filters stuff
// document.querySelector("#buttonfilter").addEventListener("click", (e) => {
//   e.preventDefault();
//   document.querySelector("body").classList.toggle("showfilter");
// });
//
// show filters stuff
document.querySelector("#buttonfilter").addEventListener("click", (e) => {
  e.preventDefault();
  document.querySelector("body").classList.toggle("showfilter");
});
