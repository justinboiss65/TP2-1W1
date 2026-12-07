// Ce script a été entièrement écrit par moi, Justin Boissonneault, en me basant sur les conceptes vu en 1J1

let header = document.querySelector("header");
let topButton = document.getElementById("rb-top");

window.addEventListener("load", init);

function init() {
  window.addEventListener("scroll", onScroll);
  if (window.scrollY < 1) {
    header.classList.remove("scrolled");
  } else {
    header.classList.add("scrolled");
  }
  if (window.scrollY > 500) {
    topButton.classList.remove("rb-top-hidden");
  } else {
    topButton.classList.add("rb-top-hidden");
  }
}

function onScroll() {
  if (window.scrollY < 1) {
    header.classList.remove("scrolled");
  } else {
    header.classList.add("scrolled");
  }
  if (window.scrollY > 500) {
    topButton.classList.remove("rb-top-hidden");
  } else {
    topButton.classList.add("rb-top-hidden");
  }
}
