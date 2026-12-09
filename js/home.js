// Scripts for the HOME page (index.html)

// ---------- 1. Your email address (used by the contact form and footer) ----------
var MY_EMAIL = "chiragsoni8857@gmail.com";   // <-- your email (used by the contact form and links)

var emailLink = document.getElementById("em");
emailLink.href = "mailto:" + MY_EMAIL;
emailLink.textContent = MY_EMAIL;

// ---------- 2. Services list: opens on hover, tap or keyboard focus ----------
function openService(item) {
  document.querySelectorAll(".item").forEach(function (x) {
    var isOpen = (x === item);
    x.dataset.open = isOpen;
    x.querySelector("button").setAttribute("aria-expanded", isOpen);
  });
}
document.querySelectorAll(".item").forEach(function (item) {
  item.addEventListener("mouseenter", function () { openService(item); });
  item.addEventListener("focusin", function () { openService(item); });
  item.querySelector("button").addEventListener("click", function () { openService(item); });
});

// ---------- 3. Projects carousel (cards come from projects/data/) ----------
var carousel = document.getElementById("car");
var prevBtn = document.querySelector(".cb.prev");
var nextBtn = document.querySelector(".cb.next");

carousel.innerHTML = PROJECTS.map(carouselCardHTML).join("");

function updateArrows() {   // grey out an arrow at the start or end
  prevBtn.disabled = carousel.scrollLeft <= 2;
  nextBtn.disabled = carousel.scrollLeft >= carousel.scrollWidth - carousel.clientWidth - 2;
}
function cardWidth() { return carousel.querySelector(".pc").getBoundingClientRect().width + 20; }

prevBtn.addEventListener("click", function () { carousel.scrollBy({ left: -cardWidth(), behavior: "smooth" }); });
nextBtn.addEventListener("click", function () { carousel.scrollBy({ left: cardWidth(), behavior: "smooth" }); });
carousel.addEventListener("scroll", updateArrows);
window.addEventListener("resize", updateArrows);
updateArrows();

// ---------- 4. Contact form: opens the visitor's email app with the message ready ----------
document.getElementById("f").addEventListener("submit", function (e) {
  e.preventDefault();
  var d = new FormData(e.target);
  var subject = "Project enquiry: " + d.get("type");
  var body = "Name: " + d.get("name") + "\nEmail: " + d.get("email") + "\nNeed: " + d.get("type") + "\n\n" + d.get("msg");
  location.href = "mailto:" + MY_EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
});
