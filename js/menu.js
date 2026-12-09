// Opens and closes the "Menu" on tablets and phones (used on every page).
document.querySelectorAll(".nav, .pnav").forEach(function (nav) {
  var button = nav.querySelector(".menu-btn");

  function setOpen(open) {
    nav.classList.toggle("open", open);
    button.setAttribute("aria-expanded", open);
    button.textContent = open ? "Close" : "Menu";
  }

  button.addEventListener("click", function (e) {
    e.stopPropagation();
    setOpen(!nav.classList.contains("open"));
  });
  nav.querySelectorAll(".menu-links a").forEach(function (link) {      // close after choosing a link
    link.addEventListener("click", function () { setOpen(false); });
  });
  document.addEventListener("click", function (e) {                    // close when tapping elsewhere
    if (!nav.contains(e.target)) setOpen(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setOpen(false);
  });
});
