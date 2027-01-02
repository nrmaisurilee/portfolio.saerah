// scroll.js
// Everything that follows the scroll. collage.js reads "story.place".

const story = {
  box: document.getElementById("story"),
  place: 0,                                   // 0 = first scene, 3 = last scene
  panels: [...document.querySelectorAll(".chapter")],
  dots: [...document.querySelectorAll(".dots i")]
};
const road = document.getElementById("road");
const track = document.getElementById("track");
const walker = document.getElementById("walker");
let extra = 0;       // how far the road moves sideways
let walkX = 0;
let roadVisible = false;

// 0 when the box reaches the top of the screen, 1 when it is about to leave
function progress(box) {
  const place = box.getBoundingClientRect();
  return Math.min(1, Math.max(0, -place.top / Math.max(1, place.height - innerHeight)));
}

// Each scene stays for a while, then moves to the next one
function placeFromScroll(amount) {
  const raw = amount * (chapters.length - 1 + 0.45);
  const scene = Math.min(chapters.length - 1, Math.floor(raw));
  if (scene === chapters.length - 1) return scene;
  const move = Math.min(1, Math.max(0, (raw - scene - 0.42) / 0.58));
  return scene + move * move * (3 - 2 * move);
}

function update() {
  story.place = placeFromScroll(progress(story.box));
  if (calm) story.place = Math.round(story.place);
  story.panels.forEach((panel, i) => {
    const away = story.place - i;
    const show = Math.max(0, 1 - Math.abs(away) * 4.5);
    panel.style.opacity = show;
    panel.style.visibility = show > 0.02 ? "visible" : "hidden";
    panel.style.transform = `translateY(${Math.abs(away) * 90}px) rotate(${[-1.6, 1.2, -1, 1.4][i] + away * 9}deg)`;
  });
  story.dots.forEach((dot, i) => dot.classList.toggle("now", i === Math.round(story.place)));
  if (!calm) track.style.transform = `translateX(${-progress(road) * extra}px)`;
}

function measure() {
  if (!calm) {
    extra = Math.max(0, track.offsetWidth - document.documentElement.clientWidth);
    road.style.height = `calc(100vh + ${extra}px)`;
  }
  update();
}

// Maisarah walks along the road. She moves in small steps, like a paper puppet.
function walk(time) {
  const goal = innerWidth * 0.04 + progress(road) * (innerWidth * 0.92 - walker.offsetWidth);
  const step = (goal - walkX) * 0.09;
  walkX += step;
  const walking = Math.abs(step) > 0.15;
  const foot = walking ? Math.floor(time / 130) % 4 : 0;
  const lean = [0, 2.4, 0, -2.4][foot];
  const lift = foot % 2 ? -5 : 0;
  walker.style.transform = `translate(${walkX}px, ${lift + 6}px) rotate(${lean}deg)`;
  if (roadVisible) requestAnimationFrame(walk);
}

// Menu buttons go to a scene
document.querySelectorAll("[data-go]").forEach((button) => button.addEventListener("click", () => {
  const scene = Number(button.dataset.go);
  const length = story.box.offsetHeight - innerHeight;
  const top = story.box.offsetTop + ((scene + 0.15) / (chapters.length - 1 + 0.45)) * length;
  scrollTo({ top, behavior: calm ? "auto" : "smooth" });
}));

// Boxes
document.querySelectorAll("[data-open]").forEach((button) => button.addEventListener("click", () => {
  document.getElementById(button.dataset.open).showModal();
  document.body.style.overflow = "hidden";
}));
document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => (document.body.style.overflow = ""));
});

// Headings, rows and tools slide up, one after another
if (!calm) {
  const watcher = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach((entry, i) => {
      setTimeout(() => entry.target.classList.remove("wait"), i * 70);
      watcher.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -6% 0px" });
  document.querySelectorAll("#background h2, #background .rows > div, .tools li, .end h2, .end .mail, .end .btn").forEach((item) => {
    item.classList.add("slide", "wait");
    watcher.observe(item);
  });

  new IntersectionObserver((entries) => {
    const now = entries[0].isIntersecting;
    if (now && !roadVisible) requestAnimationFrame(walk);
    roadVisible = now;
  }).observe(road);
}

addEventListener("scroll", update, { passive: true });
addEventListener("resize", measure);
document.fonts.ready.then(measure);
startMotionButton();
measure();
