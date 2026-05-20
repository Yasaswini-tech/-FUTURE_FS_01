// ========================= script.js =========================

// Typing Animation

const text = [
  "Frontend Developer",
  "Full Stack Learner",
  "Creative Designer",
  "Web Developer"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type() {

  if (count === text.length) {
    count = 0;
  }

  currentText = text[count];

  letter = currentText.slice(0, ++index);

  document.querySelector(".typing").textContent = letter;

  if (letter.length === currentText.length) {

    count++;

    index = 0;

  }

  setTimeout(type, 150);

})();


// Sticky Navbar Shadow

window.addEventListener("scroll", () => {

  const header = document.querySelector("header");

  if (window.scrollY > 50) {

    header.style.boxShadow =
      "0 4px 20px rgba(0,0,0,0.3)";

  }

  else {

    header.style.boxShadow = "none";

  }

});


// Contact Form

const form = document.querySelector(".contact-form");

form.addEventListener("submit", (e) => {

  e.preventDefault();

  alert("Message Sent Successfully!");

  form.reset();

});