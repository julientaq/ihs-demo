window.addEventListener("DOMContentLoaded", () => {
  console.log("dang!");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      console.log("damint");
      if (!entry?.target) return;
      const id = entry.target?.querySelector("h2")?.getAttribute("id");
      if (!id) return;
      console.log(entry);
      if (entry?.intersectionRatio > 0) {
        document
          .querySelector(`a[href="#${id}"]`)
          .parentElement.classList.add("activated");
      } else {
        document
          .querySelector(`a[href="#${id}"]`)
          .parentElement.classList.remove("activated");
      }
    });
  });

  // Track all sections that have an `id` applied
  document.querySelectorAll(".part").forEach((section) => {
    observer.observe(section);
  });
});
