// collage.js
// Four paper posters on one canvas. Scrolling tears one poster away in strips.

const stage = document.getElementById("stage");
const pen = stage.getContext("2d");
const NAVY = "#0b2236";

// ---------- drawings for the stickers ----------
const svg = (w, h, inside) => {
  const image = new Image();
  image.src = "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w * 2}" height="${h * 2}" viewBox="-8 -8 ${w + 16} ${h + 16}"><g stroke-linejoin="round" stroke-linecap="round"><g stroke="#fff" stroke-width="16" fill="#fff">${inside.replace(/(fill|stroke|stroke-width)="[^"]*"/g, (m) => (m === 'fill="none"' ? m : ""))}</g>${inside}</g></svg>`);
  image.onload = () => draw();
  return image;
};
const robot = svg(112, 112, `<path d="M56 22V8" stroke="#0b2236" stroke-width="5"/><circle cx="56" cy="8" r="7" fill="#ffc83d"/><rect x="8" y="22" width="96" height="78" rx="24" fill="#a6dafa" stroke="#0b2236" stroke-width="5"/><rect x="22" y="38" width="68" height="44" rx="14" fill="#0b2236"/><circle cx="42" cy="59" r="7" fill="#ffc83d"/><circle cx="70" cy="59" r="7" fill="#ffc83d"/>`);
const brain = svg(100, 92, `<path d="M50 14C36 4 20 14 20 28 6 34 4 54 16 62c-2 16 14 26 26 20l8 4 8-4c12 6 28-4 26-20 12-8 10-28-4-34 0-14-16-24-30-14z" fill="#ff8fa5" stroke="#0b2236" stroke-width="4"/><path d="M50 16v68M34 30q10 4 6 16M26 50q12-2 14 10M66 30q-10 4-6 16M74 50q-12-2-14 10" stroke="#0b2236" stroke-width="4" fill="none"/>`);
const laptop = svg(150, 104, `<rect x="22" y="4" width="106" height="74" rx="8" fill="#0b2236"/><path d="M36 22h34M36 38h60M50 54h42" stroke="#a6dafa" stroke-width="7"/><path d="M84 22h22" stroke="#ffc83d" stroke-width="7"/><path d="M4 98h142l-14-18H18z" fill="#a6dafa" stroke="#0b2236" stroke-width="5"/>`);
const server = svg(74, 128, `<rect x="4" y="4" width="66" height="120" rx="9" fill="#1f74ad" stroke="#0b2236" stroke-width="5"/><path d="M18 30h24M18 56h24M18 82h24M18 108h24" stroke="#fff" stroke-width="7"/><path d="M57 30h.1M57 82h.1" stroke="#ffc83d" stroke-width="10"/><path d="M57 56h.1M57 108h.1" stroke="#8fe0ab" stroke-width="10"/>`);
const cap = svg(150, 96, `<path d="M36 46v30q39 22 78 0V46" fill="#1f74ad" stroke="#0b2236" stroke-width="5"/><path d="M75 6l71 30-71 30L4 36z" fill="#0b2236"/><path d="M75 36l52 12v28" stroke="#ffc83d" stroke-width="5" fill="none"/><circle cx="127" cy="80" r="8" fill="#ffc83d"/>`);
const bulb = svg(84, 112, `<path d="M28 78q0-12-12-24a32 32 0 1 1 52 0q-12 12-12 24z" fill="#ffc83d" stroke="#0b2236" stroke-width="5"/><path d="M30 52l12 12 12-12" stroke="#0b2236" stroke-width="5" fill="none"/><rect x="28" y="82" width="28" height="22" rx="6" fill="#0b2236"/>`);
const pencil = svg(150, 40, `<path d="M4 20L34 6h100q10 0 10 14t-10 14H34z" fill="#ffc83d" stroke="#0b2236" stroke-width="5"/><path d="M4 20l16-7v14z" fill="#0b2236"/><path d="M118 6v28" stroke="#ff8fa5" stroke-width="10"/>`);
const block = (text, paper, ink) => svg(text.length * 19 + 44, 58, `<rect x="3" y="3" width="${text.length * 19 + 38}" height="52" rx="13" fill="${paper}" stroke="#0b2236" stroke-width="5"/><text x="${(text.length * 19 + 44) / 2}" y="40" font-family="Arial, sans-serif" font-weight="700" font-size="31" text-anchor="middle" fill="${ink}" stroke="none">${text}</text>`);
// Every photo says where the face is. One "unit" is 920 pixels in all photos, so the heads have the same size.
const UNIT = 920;
const photo = (name, faceX, faceY) => { const image = new Image(); image.src = name + ".webp"; image.faceX = faceX; image.faceY = faceY; image.onload = () => draw(); return image; };
const color = photo("color", 476, 200), navy = photo("navy", 476, 200), pink = photo("pink", 476, 200);
const thumbs = photo("thumbs", 500, 223), thumbsNavy = photo("thumbsnavy", 500, 223);   // used for IT
const teach = photo("teach", 455, 228), teachPink = photo("teachpink", 455, 228);       // used for Educator

// ---------- the four posters ----------
// stickers: [picture, x, y, size, angle]. x and y start at the face, 1 = height of the photo
// lines: hand-drawn lines around the head
const star = (x, y, r) => [0, 1, 2, 3].map((i) => { const a = (i * Math.PI) / 4; return [[x - Math.cos(a) * r, y - Math.sin(a) * r], [x + Math.cos(a) * r, y + Math.sin(a) * r]]; });
const posters = [
  { paper: "#a6dafa", word: "#ffffff", shape: "#ffc83d", print: color, other: navy, ink: NAVY, note: ["hi, that’s me", 0.3, -0.13],
    stickers: [[cap, -0.015, -0.2, 0.3, -0.16]], lines: [[[0.32, -0.1], [0.31, -0.02], [0.21, 0]], [[0.25, -0.04], [0.21, 0], [0.26, 0.03]], ...star(-0.31, 0.02, 0.035)] },
  { paper: NAVY, word: "#a6dafa", shape: "#1f74ad", small: 0.74, noteY: -0.1, print: thumbs, other: thumbsNavy, ink: "#ffffff", note: ["it works now", -0.31, -0.1],
    stickers: [[server, 0.33, 0, 0.16, 0.1], [laptop, -0.33, 0.03, 0.25, -0.1], [block("404", "#ff8fa5", NAVY), 0.43, 0.2, 0.14, 0.14]], lines: [[[-0.47, 0.13], [-0.52, 0.18]], [[-0.49, 0.22], [-0.55, 0.23]]] },
  { paper: "#ffffff", word: "#1f74ad", shape: "#a6dafa", print: teach, other: teachPink, ink: NAVY, note: ["any questions?", 0.3, -0.12],
    stickers: [[robot, -0.28, 0.02, 0.2, -0.12], [block("if", "#ffc83d", NAVY), 0.29, 0.02, 0.12, 0.12], [block("repeat", "#1f74ad", "#fff"), 0.28, 0.14, 0.24, -0.07], [pencil, -0.27, 0.34, 0.27, -0.5]], lines: [[[-0.2, -0.09], [-0.16, -0.14]], [[-0.3, -0.11], [-0.31, -0.17]], [[-0.4, -0.05], [-0.45, -0.08]]] },
  { paper: "#ffb9c6", word: NAVY, shape: "#ffffff", print: pink, other: color, ink: NAVY, note: ["but why?", -0.31, 0.2],
    stickers: [[brain, 0.01, -0.19, 0.2, 0.06], [bulb, 0.3, 0.06, 0.15, 0.2], [block("?", "#ffc83d", NAVY), -0.29, 0.1, 0.11, -0.16]], lines: [[[0.13, -0.27], [0.2, -0.31], [0.26, -0.27], [0.21, -0.22], [0.27, -0.16], [0.29, -0.06]], [[-0.13, -0.25], [-0.19, -0.29]], [[-0.15, -0.19], [-0.22, -0.2]]] }
];

// ---------- paper tools ----------
let width = 0, height = 0, ratio = 1, size = 0, faceX = 0, faceY = 0, near = 1, cardHeight = 240;
let beat = 0;                                   // stop-motion: a new drawing 8 times a second
const chance = (n) => { const v = Math.sin(n * 127.1) * 43758.5; return v - Math.floor(v) - 0.5; };
const shake = (n, amount) => (calm ? 0 : chance(n + beat * 13.7) * amount);
const spring = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 + 2.4 * Math.pow(t - 1, 3) + 1.4 * Math.pow(t - 1, 2));
const canvas = () => { const c = document.createElement("canvas"); c.pen = c.getContext("2d"); return c; };
const pages = [canvas(), canvas()], rubbed = canvas(), layer = canvas();
const look = { x: 0, y: 0, toX: 0, toY: 0 };

// little dots, so flat colour looks like paper
const grain = canvas();
grain.width = grain.height = 160;
for (let i = 0; i < 2600; i++) {
  grain.pen.fillStyle = i % 2 ? "rgba(255,255,255,0.16)" : "rgba(11,34,54,0.055)";
  grain.pen.fillRect(Math.random() * 160, Math.random() * 160, 1.4, 1.4);
}

// A round piece of paper, cut by hand
function paperShape(p, x, y, r, seed) {
  p.beginPath();
  for (let i = 0; i <= 26; i++) {
    const a = (i / 26) * Math.PI * 2, far = r * (1 + chance(seed + (i % 26)) * 0.09);
    p.lineTo(x + Math.cos(a) * far, y + Math.sin(a) * far);
  }
  p.closePath();
}

// The large word, letter by letter
function bigWord(p, word, colour, show) {
  p.font = "800 200px 'Bricolage Grotesque', 'Albert Sans', sans-serif";
  const small = width <= 820;
  const wide = p.measureText(word).width * 0.96;
  const fit = Math.min((width * (small ? 0.93 : 0.56)) / wide, (small ? height * 0.2 : Math.min(height * 0.42, height * 0.85 - cardHeight - 66)) / 146);
  let x = small ? (width - wide * fit) / 2 : width * 0.035;
  const y = small ? 72 + 146 * fit : height * 0.15 + 146 * fit;
  [...word].forEach((letter, i) => {
    const w = p.measureText(letter).width * 0.96 * fit;
    const up = spring(Math.min(1, Math.max(0, show * 1.7 - i * 0.08)));
    p.save();
    p.translate(x + w / 2 + look.x * -10, y + (1 - up) * 190);
    p.rotate(chance(i + word.length) * 0.07 + shake(i + 40, 0.018));
    p.scale(fit, fit);
    p.fillStyle = colour;
    p.textAlign = "center";
    p.fillText(letter, 0, 0);
    p.restore();
    x += w;
  });
}

// A line that looks drawn by hand
function handLine(p, points, show, seed) {
  const at = ([x, y], i) => [faceX + (x * near + shake(seed + i, 0.006)) * size + look.x * 14, faceY + (y + shake(seed + i + 9, 0.006)) * size];
  const all = points.map(at);
  p.beginPath();
  p.moveTo(...all[0]);
  if (all.length === 2) p.lineTo(...all[1]);
  for (let i = 1; i < all.length - 1; i++) {
    const end = i === all.length - 2 ? all[i + 1] : [(all[i][0] + all[i + 1][0]) / 2, (all[i][1] + all[i + 1][1]) / 2];
    p.quadraticCurveTo(...all[i], ...end);
  }
  p.setLineDash([size * 1.2 * show, size * 2]);
  p.stroke();
  p.setLineDash([]);
}

function drawPoster(number, page, show) {
  const poster = posters[number], p = page.pen;
  p.setTransform(ratio, 0, 0, ratio, 0, 0);
  p.fillStyle = poster.paper;
  p.fillRect(0, 0, width, height);

  p.fillStyle = poster.shape;
  paperShape(p, faceX + look.x * -6, faceY + size * 0.16, size * 0.41 * (0.7 + 0.3 * spring(show)), number * 40 + (calm ? 0 : beat % 3));
  p.fill();
  bigWord(p, chapters[number].big, poster.word, show);

  // the photo
  const zoom = (size / UNIT) * (near < 1 && poster.small ? poster.small : 1);
  const photoWidth = poster.print.width * zoom, photoHeight = poster.print.height * zoom;
  const left = faceX - poster.print.faceX * zoom + look.x * 7, top = faceY - poster.print.faceY * zoom + (1 - spring(Math.min(1, show * 1.3))) * size * 0.2;
  p.save();
  p.translate(faceX, faceY + size * 0.6);
  p.rotate(shake(1, 0.009) + look.x * 0.012);
  p.translate(-faceX, -faceY - size * 0.6);
  p.shadowColor = "rgba(11,34,54,0.28)";
  p.shadowBlur = 0;
  p.shadowOffsetX = 7 * ratio;
  p.shadowOffsetY = 7 * ratio;
  if (poster.print.width) p.drawImage(poster.print, left, top, photoWidth, photoHeight);
  p.shadowColor = "transparent";
  if (rubbing && poster.other.width) {
    layer.pen.globalCompositeOperation = "source-over";
    layer.pen.clearRect(0, 0, layer.width, layer.height);
    layer.pen.drawImage(rubbed, 0, 0);
    layer.pen.globalCompositeOperation = "source-in";
    layer.pen.drawImage(poster.other, left, top, photoWidth, photoHeight);
    p.drawImage(layer, 0, 0, width, height);
  }
  p.restore();

  // stickers jump on, one after another
  poster.stickers.forEach(([picture, x, y, big, angle], i) => {
    const on = spring(Math.min(1, Math.max(0, show * 2.2 - 0.5 - i * 0.22)));
    if (!picture.width || on < 0.01) return;
    const w = big * size * on * (near < 1 ? 0.84 : 1), h = (w * picture.height) / picture.width;
    let stickerX = faceX + x * near * size;
    if (stickerX > width) return;
    if (near < 1) stickerX = Math.min(width - w / 2 - 22, Math.max(w / 2 + 8, stickerX));   // keep it on the phone screen
    p.save();
    p.translate(stickerX + look.x * (16 + i * 7), faceY + y * size + look.y * (8 + i * 4));
    p.rotate(angle + shake(i + 20, 0.07) + (1 - on) * 0.8);
    p.drawImage(picture, -w / 2, -h / 2, w, h);
    p.restore();
  });

  // pen lines and a note
  p.strokeStyle = p.fillStyle = poster.ink;
  p.lineWidth = Math.max(3, size * 0.0085);
  p.lineCap = p.lineJoin = "round";
  const pencilShow = Math.min(1, Math.max(0, show * 2 - 0.9));
  if (pencilShow > 0) {
    poster.lines.forEach((points, i) => handLine(p, points, pencilShow, i * 11 + number * 50));
    const [text, x, y] = poster.note;
    p.save();
    p.font = `${near < 1 ? 21 : size * 0.058}px 'Gochi Hand', cursive`;
    p.textAlign = "center";
    const half = p.measureText(text).width / 2 + 12;
    p.translate(Math.min(width - half, Math.max(half, faceX + x * size)), faceY + (near < 1 ? poster.noteY || -0.215 : y) * size);
    p.rotate(-0.07 + shake(77, 0.03));
    p.globalAlpha = pencilShow;
    p.fillText(text, 0, 0);
    p.restore();
  }
  p.fillStyle = p.createPattern(grain, "repeat");
  p.fillRect(0, 0, width, height);
}

// ---------- tearing ----------
const STRIPS = 7;
function tornEdge(path, y, seed, back) {
  const steps = 22;
  for (let i = 0; i <= steps; i++) {
    const n = back ? steps - i : i;
    path.lineTo((n / steps) * (width + 80) - 40, y + chance(seed * 31 + n) * 15 + chance(seed * 7 + Math.floor(n / 4)) * 16);
  }
}

function drawStrips(amount) {
  const size = height / STRIPS;
  pen.drawImage(pages[1], 0, 0, width, height);
  for (let i = 0; i < STRIPS; i++) {
    // the old poster leaves from the top strip to the bottom strip
    const go = Math.min(1, Math.max(0, amount * 1.75 - (i / STRIPS) * 0.75));
    const away = go * go * (width + 120) * (i % 2 ? 1 : -1);
    if (go >= 1) continue;
    const path = new Path2D();
    i === 0 ? (path.lineTo(-40, -30), path.lineTo(width + 40, -30)) : tornEdge(path, i * size, i, false);
    i === STRIPS - 1 ? (path.lineTo(width + 40, height + 30), path.lineTo(-40, height + 30)) : tornEdge(path, (i + 1) * size, i + 1, true);
    path.closePath();
    pen.save();
    pen.translate(width / 2 + away, i * size);
    pen.rotate(go * (i % 2 ? 0.12 : -0.12));
    pen.translate(-width / 2, -i * size);
    pen.fillStyle = pen.strokeStyle = "#ffffff";
    pen.lineWidth = go > 0 ? 9 : 0.01;
    pen.lineJoin = "round";
    pen.stroke(path);
    pen.clip(path);
    pen.drawImage(pages[0], 0, 0, width, height);
    pen.restore();
  }
}

// ---------- one picture ----------
let place = story.place, shown = [0, 0, 0, 0], frame = 0, last = 0, visible = true, rubbing = false, lastRub = -9999;

function drawFrame(time) {
  frame = 0;
  const seconds = Math.min(0.06, (time - last) / 1000 || 0.016);
  last = time;
  const newBeat = Math.floor(time / 125);
  const fresh = newBeat !== beat;
  beat = newBeat;

  const before = place;
  place += (story.place - place) * (calm ? 1 : 1 - Math.pow(0.0006, seconds));
  if (Math.abs(story.place - place) < 0.0008) place = story.place;
  look.x += (look.toX - look.x) * 0.12;
  look.y += (look.toY - look.y) * 0.12;

  // stickers arrive when their poster is on the screen
  let arriving = false;
  shown = shown.map((value, i) => {
    const close = Math.abs(place - i) < 0.62;
    const next = calm ? 1 : Math.min(1, Math.max(0, value + (close ? seconds / 1.15 : -seconds * 2)));
    if (next !== value) arriving = true;
    return next;
  });

  rubbing = time - lastRub < 2600;
  if (rubbing && fresh) {
    rubbed.pen.globalCompositeOperation = "destination-out";
    rubbed.pen.fillStyle = time - lastRub > 1500 ? "rgba(0,0,0,0.3)" : "rgba(0,0,0,0.04)";
    rubbed.pen.fillRect(0, 0, rubbed.width, rubbed.height);
  }

  // draw only when something changed: kind to phone batteries
  const moving = place !== before || arriving || rubbing || Math.abs(look.toX - look.x) > 0.004;
  if (moving || fresh || calm) {
    const scene = Math.min(posters.length - 1, Math.floor(place)), amount = place - scene;
    pen.setTransform(ratio, 0, 0, ratio, 0, 0);
    drawPoster(scene, pages[0], shown[scene]);
    if (amount > 0.001) {
      drawPoster(scene + 1, pages[1], shown[scene + 1]);
      drawStrips(amount);
    } else {
      pen.drawImage(pages[0], 0, 0, width, height);
    }
  }
  if (visible && !document.hidden && (!calm || rubbing)) draw();
}

function draw() {
  if (!frame) frame = requestAnimationFrame(drawFrame);
}

function resize() {
  width = stage.clientWidth;
  height = stage.clientHeight;
  if (!width) return;
  ratio = Math.min(devicePixelRatio || 1, 2);
  [stage, ...pages, rubbed, layer].forEach((c) => { c.width = Math.round(width * ratio); c.height = Math.round(height * ratio); });
  [rubbed, layer].forEach((c) => c.pen.setTransform(ratio, 0, 0, ratio, 0, 0));
  const small = width <= 820;
  size = small ? Math.min(width * 1.6, height * 0.74) : Math.min(height * 0.86, width * 0.62);
  faceX = small ? width * 0.5 : width * 0.74;
  cardHeight = Math.max(...story.panels.map((panel) => panel.offsetHeight));
  faceY = height - size * 0.78;
  // on a phone the stickers move closer, so they stay on the screen
  near = small ? Math.min(1, (width / 2 / size - 0.045) / 0.33) : 1;
  draw();
}

// ---------- finger and mouse ----------
let from = null;
function rub(x, y) {
  const now = performance.now();
  if (!from || now - lastRub > 250) from = [x, y];
  const r = Math.max(34, size * 0.075), steps = Math.ceil(Math.hypot(x - from[0], y - from[1]) / (r * 0.35)) + 1;
  rubbed.pen.globalCompositeOperation = "source-over";
  rubbed.pen.fillStyle = "#000";
  for (let i = 1; i <= steps; i++) {
    paperShape(rubbed.pen, from[0] + ((x - from[0]) * i) / steps, from[1] + ((y - from[1]) * i) / steps, r, Math.floor(Math.random() * 99));
    rubbed.pen.fill();
  }
  from = [x, y];
  lastRub = now;
  look.toX = (x / width - 0.5) * 2;
  look.toY = (y / height - 0.5) * 2;
  draw();
}
const place2d = (point) => { const box = stage.getBoundingClientRect(); rub(point.clientX - box.left, point.clientY - box.top); };
stage.addEventListener("touchstart", (event) => place2d(event.touches[0]), { passive: true });
stage.addEventListener("touchmove", (event) => place2d(event.touches[0]), { passive: true });
stage.addEventListener("pointermove", (event) => { if (event.pointerType === "mouse") place2d(event); });

new IntersectionObserver((entries) => {
  visible = entries[0].isIntersecting;
  if (visible) draw();
}).observe(stage);
document.addEventListener("visibilitychange", draw);
addEventListener("scroll", () => { if (visible) draw(); }, { passive: true });
new ResizeObserver(resize).observe(stage);
Promise.all([document.fonts.load("800 40px 'Bricolage Grotesque'"), document.fonts.load("20px 'Gochi Hand'")]).then(draw, draw);
addEventListener("load", () => document.fonts.load("800 40px 'Bricolage Grotesque'").then(draw));
resize();
