// Put the current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();

// Click a lesson to toggle it as done
const lessons = document.querySelectorAll("#lesson-list li");

lessons.forEach(function (lesson) {
  lesson.addEventListener("click", function () {
    lesson.classList.toggle("done");
  });
});

// Greeting button
const greetBtn = document.getElementById("greet-btn");
const greetOutput = document.getElementById("greet-output");

greetBtn.addEventListener("click", function () {
  greetOutput.textContent = "Hello from JavaScript! 👋";
});
