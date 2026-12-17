// Show a random coding quote in the browser console
const quotes = [
  "Commit early, commit often.",
  "A branch is just a pointer to a commit.",
  "git status is your best friend."
];

const pick = quotes[Math.floor(Math.random() * quotes.length)];
console.log("Quote of the day: " + pick);
