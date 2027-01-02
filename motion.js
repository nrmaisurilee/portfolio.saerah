// motion.js
// Some phones have "Reduce Motion" turned on. Then we start calm,
// and show a button so the visitor can turn the animation on.

let savedMotion = null;
try { savedMotion = localStorage.getItem("motion"); } catch {}

const asksCalm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const calm = asksCalm && savedMotion !== "on";
document.documentElement.classList.toggle("calm", calm);

function startMotionButton() {
  const button = document.getElementById("motionButton");
  if (!asksCalm) return;
  button.hidden = false;
  button.textContent = calm ? "Turn on animation" : "Turn off animation";
  button.addEventListener("click", () => {
    try { localStorage.setItem("motion", calm ? "on" : "off"); } catch {}
    location.reload();
  });
}
