// Dummy list of books
const books = [
  "Introduction to Python",
  "Javascript Essentials",
  "The History of Rwanda",
  "Advanced Web Development",
  "Ururimi n'Umuco",
  "Learning AI & ML"
];

document.addEventListener("DOMContentLoaded", () => {
  const input = document.querySelector(".hero input");
  input.addEventListener("keyup", (e) => {
    const query = e.target.value.toLowerCase();
    const results = books.filter(book => book.toLowerCase().includes(query));
    console.log("Search results:", results); // You can display these later
  });
});


const languageSwitch = document.getElementById("language-switch");
languageSwitch?.addEventListener("change", () => {
  const lang = languageSwitch.value;
  alert("Language switched to: " + (lang === "en" ? "English" : "Kinyarwanda"));
  // Future: you can use i18n or replace text dynamically
});

