let header = document.querySelector("header");

window.addEventListener("load", init);

function init() {
  window.addEventListener("scroll", onScroll);
  if (window.scrollY < 1) {
    header.classList.remove("scrolled");
  } else {
    header.classList.add("scrolled");
  }
}

function onScroll() {
  if (window.scrollY < 1) {
    header.classList.remove("scrolled");
  } else {
    header.classList.add("scrolled");
  }
}
