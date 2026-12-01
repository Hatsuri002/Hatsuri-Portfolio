const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

// Typing animation
const phrases = [
  "Computer Science Student",
  "Learning | Coding | Building",
  "Aspiring Software Developer"
];

const typing = document.getElementById("typing");

let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function type() {
  const phrase = phrases[phraseIndex];

  typing.textContent = phrase.substring(0, charIndex);

  let delay = deleting ? 45 : 85;

  if (!deleting && charIndex === phrase.length) {
    deleting = true;
    delay = 1800;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    delay = 300;
  } else {
    charIndex += deleting ? -1 : 1;
  }

  setTimeout(type, delay);
}

if (!reducedMotion) {
  type();
}

// Falling cherry blossom petals
const petals = document.getElementById("petals");

if (!reducedMotion) {
  for (let i = 0; i < 25; i++) {
    const petal = document.createElement("span");

    petal.className = "petal";
    petal.style.left = Math.random() * 100 + "%";
    petal.style.animationDuration =
      8 + Math.random() * 12 + "s";
    petal.style.animationDelay =
      -Math.random() * 20 + "s";
    petal.style.opacity =
      0.1 + Math.random() * 0.35;

    petals.appendChild(petal);
  }
}

// Mobile navigation
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

document.querySelectorAll("#nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Back-to-top button
const backTop = document.getElementById("back-top");

window.addEventListener("scroll", () => {
  backTop.style.display =
    window.scrollY > 400 ? "block" : "none";
});

backTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: reducedMotion ? "auto" : "smooth"
  });
});

// Automatically update copyright year
document.getElementById("year").textContent =
  new Date().getFullYear();
