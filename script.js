// ---------- Elements ----------
const glow = document.querySelector(".cursor-glow");
const dot = document.querySelector(".cursor-dot");
const starsContainer = document.querySelector(".stars");

// ---------- Mouse + glow positions ----------
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let glowX = mouseX;
let glowY = mouseY;

// ---------- Parallax positions ----------
let parallaxX = 0;
let parallaxY = 0;

// ---------- Create stars ----------
const stars = [];

for (let i = 0; i < 150; i++) {
  const star = document.createElement("div");
  star.classList.add("star");

  const size = Math.random() * 2 + 1;
  star.style.width = size + "px";
  star.style.height = size + "px";
  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  star.style.animationDelay = Math.random() * 5 + "s";
  star.style.animationDuration = (Math.random() * 3 + 2) + "s";

  starsContainer.appendChild(star);

  // remember each star and how "close" it is
  stars.push({ element: star, depth: size * 0.04 });
}

// ---------- Mouse tracking ----------
document.addEventListener("mousemove", function (event) {
  mouseX = event.clientX;
  mouseY = event.clientY;
  dot.style.left = mouseX + "px";
  dot.style.top = mouseY + "px";
});

// ---------- Animation loop ----------
function animate() {
  // smooth glow
  glowX += (mouseX - glowX) * 0.1;
  glowY += (mouseY - glowY) * 0.1;
  glow.style.left = glowX + "px";
  glow.style.top = glowY + "px";

  // how far the mouse is from the screen center
  const targetX = mouseX - window.innerWidth / 2;
  const targetY = mouseY - window.innerHeight / 2;

  // smooth that distance too
  parallaxX += (targetX - parallaxX) * 0.05;
  parallaxY += (targetY - parallaxY) * 0.05;

  // move every star in the opposite direction
  stars.forEach(function (item) {
    const moveX = -parallaxX * item.depth;
    const moveY = -parallaxY * item.depth;
    item.element.style.transform = "translate(" + moveX + "px, " + moveY + "px)";
  });

  requestAnimationFrame(animate);
}

animate();
// ---------- Shooting stars ----------
function createShootingStar() {
  const shootingStar = document.createElement("div");
  shootingStar.classList.add("shooting-star");

  shootingStar.style.left = Math.random() * window.innerWidth * 0.7 + "px";
  shootingStar.style.top = Math.random() * window.innerHeight * 0.4 + "px";

  starsContainer.appendChild(shootingStar);

  // remove it after the animation ends so the page stays light
  setTimeout(function () {
    shootingStar.remove();
  }, 1500);
}

setInterval(createShootingStar, 4000);
