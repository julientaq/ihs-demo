import slugify from "slugify";

export default function (eleventyConfig, options) {
  eleventyConfig.addFilter("makeSelectOptionFromData", (data, keys) => {
    // for each filter create a li with a checkbox and the right datanaming

    // const newdata = replaceListWithArray(data.motif);

    const keysToCollect = keys.split(",");
    const allValues = getUniqueValues(data, keysToCollect);

    const meta = new Set();

    allValues.forEach((filtervalue) => {
      filtervalue.split(";").forEach((val) => {
        //dont use unknown
        if (val.includes("?") || val.includes("*")) return;
        meta.add(val.trim());
      });
    });

    // generate box
    let output = "";
    [...meta]
      .sort((nameA, nameB) => nameA.localeCompare(nameB, "fr"))
      .forEach((filtervalue) => {
        output =
          output +
          `<option value="${filtervalue.trim()}">${filtervalue.trim()}</option>`;
        // `<label> <input type="checkbox" class="filter-checkbox" value="${filtervalue.trim()}"><span class="filter-name">${filtervalue.trim()}</span></label>`;
      });
    return output;
  });

  eleventyConfig.addFilter("makefilters", function (data, keys) {
    // for each filter create a li with a checkbox and the right datanaming

    // const newdata = replaceListWithArray(data.motif);

    const keysToCollect = keys.split(",");
    const allValues = getUniqueValues(data, keysToCollect);

    const meta = new Set();

    allValues.forEach((filtervalue) => {
      filtervalue.split(";").forEach((val) => {
        //dont use unknown
        if (val.includes("?") || val.includes("*")) return;
        meta.add(val.trim());
      });
    });

    // generate box
    let output = "";
    [...meta]
      .sort((nameA, nameB) => nameA.localeCompare(nameB, "fr"))
      .forEach((filtervalue) => {
        output =
          output +
          `<label> <input type="checkbox" class="filter-checkbox" value="${filtervalue.trim()}"><span class="filter-name">${filtervalue.trim()}</span></label>`;
      });
    return output;
  });
}

function getUniqueValues(jsonArray, keys) {
  const allValues = [];
  jsonArray.forEach((obj) => {
    keys.forEach((key) => {
      key = key.trim();
      if (obj.hasOwnProperty(key) && !allValues.includes(obj[key])) {
        allValues.push(obj[key]);
      }
    });
  });
  return allValues;
}

function replaceListWithArray(obj) {
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      const value = obj[key];
      if (typeof value === "string") {
        obj[key] = value.split(";"); // Splitting the string into an array
      }
    }
  }
}
