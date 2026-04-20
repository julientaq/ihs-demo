import fs from "fs";

export default function (eleventyConfig, options) {
  eleventyConfig.addFilter("reorderByCredits", function (data) {
    if (!data) return;

    // Utilisation d'un objet pour regrouper les données par credit
    const groupedData = {};

    // remplir l’objet
    data.forEach((item) => {
      const { credit, ...data } = item.data;
      if (!groupedData[credit]) {
        groupedData[credit] = [];
      }
      groupedData[credit].push(data);
    });

    // Construction du nouveau format JSON
    const result = Object.keys(groupedData)
      .map((key) => {
        return { nom: key, data: groupedData[key] };
      })
      .sort((a, b) => {
        return a.nom.localeCompare(b.nom);
      });
    //

    return result;
  });
}
