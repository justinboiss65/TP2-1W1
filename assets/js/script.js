// Ce script a été entièrement écrit par moi, Justin Boissonneault, en me basant sur les concepts vus en 1J1

// Store le header dans une variable pour pouvoir l'utiliser plus facilement
let header = document.querySelector("header");
// Store le 
let topButton = document.getElementById("rb-top");
let messageForm = document.getElementById("rb-contact");

window.addEventListener("load", init);

function init() {
  window.addEventListener("scroll", onScroll);
  document.addEventListener("click", mainOnClick);
  // Appelle la fonction mouseOnForm lorsque la souris entre sur le parent du formulaire
  messageForm.addEventListener("mouseenter", mouseOnForm);
  // Appelle la fonction mouseOnForm lorsque la souris sort du parent du formulaire
  messageForm.addEventListener("mouseleave", mouseOutForm);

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

function mainOnClick() {
  let messageButton = document.getElementById("rb-contact-button-check");

  if (messageButton.checked && !bMouseOnForm) {
    messageButton.checked = false;
  }
  messageForm.removeEventListener("mouseover");
}

// Si la souris entre sur formulaire, on met la valeur de bMouseOnForm à true.
function mouseOnForm() {
  bMouseOnForm = true;
}
// Si la souris sort du formulaire, on met la valeur de bMouseOnForm à false
function mouseOutForm() {
  bMouseOnForm = false;
}
