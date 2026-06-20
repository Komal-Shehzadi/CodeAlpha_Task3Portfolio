// MOBILE MENU
// MOBILE MENU
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");
const closeMenu = document.getElementById("closeMenu");
const menuOverlay = document.getElementById("menuOverlay");

function openMobileMenu() {
  mobileMenu.classList.add("active");
  menuOverlay.classList.add("active");
  document.body.classList.add("menu-open");
}

function closeMobileMenu() {
  mobileMenu.classList.remove("active");
  menuOverlay.classList.remove("active");
  document.body.classList.remove("menu-open");
}

// Open menu
hamburger.addEventListener("click", openMobileMenu);

// Close menu (button + overlay)
closeMenu.addEventListener("click", closeMobileMenu);
menuOverlay.addEventListener("click", closeMobileMenu);
// TYPING EFFECT
const text = ["Frontend Developer", "UI Designer", "JavaScript Engineer"];
let i = 0;
let j = 0;
let current = "";
let isDeleting = false;

function type(){
current = text[i];

if(isDeleting){
j--;
}else{
j++;
}

document.querySelector(".typed-text").textContent =
current.substring(0,j);

if(!isDeleting && j === current.length){
isDeleting = true;
setTimeout(type, 1200);
return;
}

if(isDeleting && j === 0){
isDeleting = false;
i = (i+1) % text.length;
}

setTimeout(type, isDeleting ? 60 : 100);
}

type();

// SCROLL REVEAL
const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
reveals.forEach(el => {
const top = el.getBoundingClientRect().top;
if(top < window.innerHeight - 100){
el.classList.add("active");
}
});
});
function closeMobileMenu(){
mobileMenu.classList.remove("active");
menuOverlay.classList.remove("active");
document.body.classList.remove("menu-open"); 
}

closeMenu.addEventListener("click", closeMobileMenu);
menuOverlay.addEventListener("click", closeMobileMenu);