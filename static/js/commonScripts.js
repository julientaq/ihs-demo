document.querySelectorAll(".daytoday").forEach((daytoday) => {
  let options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  daytoday.innerHTML = `, consulté le ${new Date()
    .toLocaleDateString("fr", options)
    .replace(" ", "&nbsp;")}`;
});

// cancel image context menu prevention
// document.querySelectorAll("img").forEach((img) => {
//   // for development purpose
//   img.removeAttribute("oncontextmenu");
// });
