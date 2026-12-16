// Toggle a dark background when the "t" key is pressed
document.addEventListener("keydown", function (event) {
  if (event.key === "t") {
    document.body.classList.toggle("dark");
  }
});
