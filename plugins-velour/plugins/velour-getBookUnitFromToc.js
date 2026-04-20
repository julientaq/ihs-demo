export default function (eleventyConfig) {
  eleventyConfig.addFilter(
    "getBookUnit",
    (id, collection, tableOfContent, sorties) => {
      // Flatten the tableOfContent into a single list of items, preserving part info
      const divisions = tableOfContent.flatMap((part) =>
        (part.items || []).map((item) => ({
          ...item,
          part: part.part || part.title || null,
        })),
      );

      // // TODO: filtre les sorties
      //         let filteredCollection = collection.filter(e.data.sortie)

      let bookunit = {
        current: { data: null, unit: null },
        prev: { data: null, unit: null },
        next: { data: null, unit: null },
      };

      // Find current index
      const currentIndex = divisions.findIndex(
        (div) => div.id?.toLowerCase() === id?.toLowerCase(),
      );

      if (currentIndex !== -1) {
        // Current unit
        bookunit.current.unit = divisions[currentIndex];
        const currentObj = collection.find(
          (obj) => obj.data.id === bookunit.current.unit.id,
        );
        bookunit.current.data = currentObj ? currentObj.data : null;

        // Previous unit (cross-part aware)
        if (currentIndex > 0) {
          bookunit.prev.unit = divisions[currentIndex - 1];
          const prevObj = collection.find(
            (obj) => obj.data.id === bookunit.prev.unit.id,
          );
          bookunit.prev.data = prevObj ? prevObj.data : null;
        }

        // Next unit (cross-part aware)
        if (currentIndex < divisions.length - 1) {
          bookunit.next.unit = divisions[currentIndex + 1];
          const nextObj = collection.find(
            (obj) => obj.data.id === bookunit.next.unit.id,
          );
          bookunit.next.data = nextObj ? nextObj.data : null;
        }
      }

      return bookunit;
    },
  );
}
