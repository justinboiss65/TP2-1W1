let root = document.querySelector(":root");
let JSONtheme = localStorage.getItem("theme");
let header = document.querySelector("header");
let bLight = false;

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

function switchTheme() {
  // https://developer.mozilla.org/en-US/docs/Web/API/Element/getAttribute
  if (bLight) {
    root.classList.add("dark");
    root.classList.remove("light");
    bLight = false;
  } else {
    root.classList.remove("dark");
    root.classList.add("light");
    bLight = true;
  }
}
