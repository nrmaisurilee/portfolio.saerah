// scroll.js
// Things that move while you scroll.

const noMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

// 1. Headings slide up when they come into view
if (!noMotion) {
  const watcher = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.remove("wait");
        watcher.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px" });

  document.querySelectorAll(".part h2, .part .lead").forEach((item) => {
    item.classList.add("wait");
    watcher.observe(item);
  });
}

// 2. The sentence, the sample system and the road follow the scroll
const statementBox = document.getElementById("statement");
const words = [...statementBox.querySelectorAll("span")];
const appBox = document.querySelector(".app");
const road = document.getElementById("road");
const track = document.getElementById("track");
const car = document.getElementById("car");
const wheels = car.querySelectorAll(".wheel");
let extra = 0;       // how far the road moves sideways
let carX = 0;

function measure() {
  if (noMotion) return;
  extra = Math.max(0, track.offsetWidth - innerWidth);
  road.style.height = `calc(100vh + ${extra}px)`;
  update();
}

// 0 when the box reaches the top of the screen, 1 when it is about to leave
function progress(box) {
  const place = box.getBoundingClientRect();
  return Math.min(1, Math.max(0, -place.top / Math.max(1, place.height - innerHeight)));
}

function update() {
  const filled = progress(statementBox) * 1.25 * words.length;
  words.forEach((word, i) => word.classList.toggle("on", i < filled + 1));

  const top = appBox.getBoundingClientRect().top;
  const near = Math.min(1, Math.max(0, 1 - (top - innerHeight * 0.25) / (innerHeight * 0.75)));
  appBox.style.transform = near < 1 ? `scale(${0.86 + near * 0.14})` : "";

  track.style.transform = `translateX(${-progress(road) * extra}px)`;
}

// The robot catches up smoothly
function drive() {
  const goal = innerWidth * 0.05 + progress(road) * (innerWidth * 0.9 - 120);
  const step = (goal - carX) * 0.09;
  carX += step;
  car.style.transform = `translateX(${carX}px) rotate(${Math.max(-7, Math.min(7, -step * 0.5))}deg)`;
  const turn = (carX + progress(road) * extra) * 3;
  wheels.forEach((wheel) => (wheel.style.transform = `rotate(${turn}deg)`));
  if (roadVisible) requestAnimationFrame(drive);
}

let roadVisible = false;
if (!noMotion) {
  new IntersectionObserver((entries) => {
    const now = entries[0].isIntersecting;
    if (now && !roadVisible) requestAnimationFrame(drive);
    roadVisible = now;
  }).observe(road);
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", measure);
  document.fonts.ready.then(measure);
  measure();
}
