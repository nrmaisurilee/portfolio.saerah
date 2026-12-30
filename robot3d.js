// robot3d.js
// Two 3D pictures of the same robot: outside and inside.
// The mouse or finger paints a mask, and the mask shows the inside.

const stage = document.getElementById("stage");
const lookButton = document.getElementById("lookInside");

function startRobot() {
  const renderer = new THREE.WebGLRenderer({ canvas: stage, antialias: false, powerPreference: "high-performance" });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 60);

  // ---------- helpers ----------
  const color = (hex) => new THREE.Color(hex).convertSRGBToLinear();
  const mat = (hex, more = {}) => new THREE.MeshStandardMaterial({ color: color(hex), roughness: 0.42, ...more });
  const glow = (hex) => new THREE.MeshBasicMaterial({ color: color(hex) });

  function add(parent, shape, material, x = 0, y = 0, z = 0) {
    const mesh = new THREE.Mesh(shape, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }

  // A box with soft corners. detail = how round the corners are
  function softBox(w, h, d, r = 0.15, edge = 0.06, detail = 8) {
    const x = w / 2 - edge, y = h / 2 - edge;
    const s = new THREE.Shape();
    s.moveTo(-x + r, -y);
    s.lineTo(x - r, -y); s.quadraticCurveTo(x, -y, x, -y + r);
    s.lineTo(x, y - r); s.quadraticCurveTo(x, y, x - r, y);
    s.lineTo(-x + r, y); s.quadraticCurveTo(-x, y, -x, y - r);
    s.lineTo(-x, -y + r); s.quadraticCurveTo(-x, -y, -x + r, -y);
    const box = new THREE.ExtrudeGeometry(s, { depth: d - edge * 2, bevelSize: edge, bevelThickness: edge, bevelSegments: Math.ceil(detail * 0.75), curveSegments: detail * 2 });
    box.translate(0, 0, -(d - edge * 2) / 2);
    return box;
  }
  const ball = (r) => new THREE.SphereGeometry(r, 40, 28);
  const tube = (top, bottom, h, sides = 56) => new THREE.CylinderGeometry(top, bottom, h, sides);
  const wire = (points, thick, material, parent) =>
    add(parent, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p))), 60, thick, 10), material);

  function makeScene(background, power) {
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(background);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x8cc6ea, 0.62 * power));
    const sun = new THREE.DirectionalLight(0xffffff, 0.68 * power);
    sun.position.set(-5, 8, 8);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5 });
    sun.shadow.radius = 5;
    sun.shadow.normalBias = 0.03;
    scene.add(sun);
    return scene;
  }

  // ---------- outside ----------
  const outside = makeScene("#a6dafa", 1);
  const white = mat("#ffffff");
  const light = mat("#d5edfb");
  const sky = mat("#3fa6e6");
  const navy = mat("#12304a", { roughness: 0.25 });
  const yellow = mat("#ffc83d");

  const headA = new THREE.Group();
  outside.add(headA);
  add(headA, softBox(3.5, 2.6, 2.3, 0.72, 0.28), white);
  add(headA, softBox(2.86, 1.76, 0.2, 0.56, 0.07), navy, 0, -0.04, 1.12);
  const eyes = [-0.64, 0.64].map((x) => {
    const eye = add(headA, ball(0.28), glow("#a5e3ff"), x, 0.1, 1.2);
    eye.scale.z = 0.25;
    eye.castShadow = false;
    return eye;
  });
  const smile = add(headA, new THREE.TorusGeometry(0.3, 0.05, 12, 40, Math.PI), glow("#a5e3ff"), 0, -0.34, 1.23);
  smile.rotation.z = Math.PI;
  [-1, 1].forEach((side) => {
    add(headA, tube(0.48, 0.48, 0.3), sky, side * 1.86, -0.02, 0).rotation.z = Math.PI / 2;
    add(headA, tube(0.26, 0.26, 0.12), white, side * 2.04, -0.02, 0).rotation.z = Math.PI / 2;
  });
  add(headA, tube(1.12, 1.24, 0.6), navy, 0, 1.5, 0);
  add(headA, softBox(2.9, 2.9, 0.16, 0.08, 0.05), navy, 0, 1.9, 0).rotation.set(-Math.PI / 2, 0, Math.PI / 4);
  add(headA, ball(0.12), yellow, 0, 2.02, 0);
  wire([[0, 2.02, 0], [0.9, 2.04, 0.7], [1.62, 1.95, 0.86], [1.76, 1.2, 0.92]], 0.045, yellow, headA);
  add(headA, tube(0.09, 0.17, 0.5), yellow, 1.76, 1, 0.92);

  // neck and shoulders
  function body(scene, shell, neck, badge) {
    const group = new THREE.Group();
    scene.add(group);
    if (neck) add(group, tube(0.5, 0.56, 0.7), neck, 0, -1.6, 0);
    if (shell) add(group, softBox(3.7, 2.6, 1.8, 0.8, 0.25), shell, 0, -3.05, 0);
    if (badge) {
      add(group, softBox(1.7, 0.84, 0.14, 0.2, 0.05), badge, 0, -2.55, 0.9);
      [-0.42, 0, 0.42].forEach((x, i) => add(group, ball(0.11), i === 1 ? yellow : white, x, -2.55, 1));
      [-1, 1].forEach((side) => add(group, ball(0.62), badge, side * 2.05, -2.55, 0));
    }
    return group;
  }
  body(outside, white, light, sky);

  // ---------- inside ----------
  const inside = makeScene("#0b2236", 0.95);
  const headB = new THREE.Group();
  inside.add(headB);
  const lines = new THREE.LineBasicMaterial({ color: color("#6fc6f7"), transparent: true, opacity: 0.5 });
  const wireBox = (shape, parent, x, y, z) => {
    const mesh = new THREE.LineSegments(new THREE.WireframeGeometry(shape), lines);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  };
  wireBox(softBox(3.5, 2.6, 2.3, 0.72, 0.28, 4), headB, 0, 0, 0);
  wireBox(tube(1.12, 1.24, 0.6, 28), headB, 0, 1.5, 0);
  wireBox(new THREE.BoxGeometry(2.9, 0.16, 2.9, 6, 1, 6), headB, 0, 1.9, 0).rotation.y = Math.PI / 4;
  [-1, 1].forEach((side) => { wireBox(tube(0.48, 0.48, 0.3, 24), headB, side * 1.86, -0.02, 0).rotation.z = Math.PI / 2; });
  const bodyB = new THREE.Group();
  inside.add(bodyB);
  wireBox(softBox(3.7, 2.6, 1.8, 0.8, 0.25, 4), bodyB, 0, -3.05, 0);

  // the brain
  const brain = new THREE.Group();
  brain.scale.setScalar(1.06);
  headB.add(brain);
  [-1, 1].forEach((side) => add(brain, halfBrain(side), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5 })));

  // Half of a ball, pushed in and out to make the folds
  function halfBrain(side) {
    const shape = new THREE.SphereGeometry(1, 170, 120, side > 0 ? -Math.PI / 2 : Math.PI / 2, Math.PI);
    const p = shape.attributes.position;
    const colors = [];
    const deep = color("#1d76b8"), high = color("#ffffff"), mixed = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const wave = Math.sin(7.5 * y + 2.6 * Math.sin(3.2 * z + x) + 1.4 * Math.sin(5 * x + 2 * z))
                 + 0.75 * Math.sin(7 * z + 2.4 * Math.sin(3.6 * y + 2 * x) + 1.5);
      const fold = Math.pow(Math.min(1, Math.abs(wave) * 0.95), 0.55);
      const size = 0.88 + 0.15 * fold;
      p.setXYZ(i, x * size * 1.3 + side * 0.05, y * size * (y < -0.45 ? 0.86 : 1.03), z * size * 1.02);
      mixed.copy(deep).lerp(high, fold);
      colors.push(mixed.r, mixed.g, mixed.b);
    }
    shape.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    shape.computeVertexNormals();
    return shape;
  }

  // wires from the brain to a small circuit board
  const board = add(bodyB, softBox(2.1, 1.1, 0.12, 0.12, 0.04), mat("#0a6fb3"), 0, -2.75, 0.3);
  board.castShadow = false;
  add(bodyB, softBox(0.62, 0.5, 0.12, 0.04, 0.02), mat("#0b2236"), 0, -2.75, 0.42);
  [-0.75, 0.75].forEach((x) => [-0.25, 0, 0.25].forEach((y) => add(bodyB, ball(0.06), yellow, x, -2.75 + y, 0.4)));
  ["#ffc83d", "#6fc6f7", "#ffffff", "#ffc83d", "#6fc6f7"].forEach((hex, i) => {
    const x = (i - 2) * 0.17;
    wire([[x, -0.75, 0], [x * 0.7, -1.3, 0.12 * (i % 2)], [x * 1.4, -1.8, 0.1], [x * 2.4, -2.3, 0.36]], 0.05, mat(hex), bodyB);
  });
  // small signals that travel up the wires
  const signals = [0, 1, 2].map((i) => add(bodyB, ball(0.085), glow("#ffe9a8"), (i - 1) * 0.17, 0, 0.2));

  // the three words around the brain
  const wordsBack = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ transparent: true }));
  wordsBack.position.z = -2.4;
  inside.add(wordsBack);

  function drawWords() {
    const c = document.createElement("canvas");
    // Only on wide screens. On a phone there is no space beside the head.
    c.width = 2048;
    c.height = 1100;
    const pen = c.getContext("2d");
    pen.fillStyle = "#8fd3ff";
    const places = [["IT", 60, 330, 230], ["Psychology", 60, 850, 118], ["Education", 1430, 560, 128]];
    places.forEach(([word, x, y, size]) => {
      pen.font = `700 ${size}px 'Albert Sans', sans-serif`;
      pen.fillText(word, x, y);
    });
    const texture = new THREE.CanvasTexture(c);
    texture.encoding = THREE.sRGBEncoding;
    wordsBack.material.map = texture;
    wordsBack.material.needsUpdate = true;
  }

  // ---------- the mask and the final picture ----------
  const sharp = renderer.capabilities.isWebGL2;
  const target = () => {
    const t = sharp ? new THREE.WebGLMultisampleRenderTarget(4, 4) : new THREE.WebGLRenderTarget(4, 4);
    t.texture.encoding = THREE.sRGBEncoding;
    return t;
  };
  const pictureA = target();
  const pictureB = target();
  let maskNow = new THREE.WebGLRenderTarget(4, 4);
  let maskNext = new THREE.WebGLRenderTarget(4, 4);

  const flatCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const flat = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
  const flatScene = new THREE.Scene().add(flat);
  const vertexShader = "varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";

  // Paints a soft line from the last point to the new point. Old paint flows and fades.
  const paint = new THREE.ShaderMaterial({
    vertexShader,
    uniforms: { old: { value: null }, from: { value: new THREE.Vector2() }, to: { value: new THREE.Vector2() }, size: { value: 0 }, aspect: { value: 1 }, time: { value: 0 } },
    fragmentShader: `
      varying vec2 vUv;
      uniform sampler2D old; uniform vec2 from, to; uniform float size, aspect, time;
      void main() {
        vec2 flow = vec2(sin(vUv.y * 17.0 + time * 1.3) + sin(vUv.y * 7.0 - time), cos(vUv.x * 19.0 - time * 1.1) + 0.7) * 0.0011;
        float paint = max(0.0, texture2D(old, vUv - flow).r - 0.0085);
        vec2 stretch = vec2(aspect, 1.0);
        vec2 p = (vUv - from) * stretch, line = (to - from) * stretch;
        float along = clamp(dot(p, line) / max(dot(line, line), 0.00001), 0.0, 1.0);
        float brush = size > 0.0 ? 1.0 - smoothstep(size * 0.35, size, length(p - line * along)) : 0.0;
        gl_FragColor = vec4(max(paint, brush), 0.0, 0.0, 1.0);
      }`
  });

  const mix = new THREE.ShaderMaterial({
    vertexShader,
    uniforms: { a: { value: pictureA.texture }, b: { value: pictureB.texture }, mask: { value: null }, open: { value: 0 }, aspect: { value: 1 }, time: { value: 0 } },
    fragmentShader: `
      varying vec2 vUv;
      uniform sampler2D a, b, mask; uniform float open, aspect, time;
      void main() {
        vec2 p = (vUv - vec2(0.5, 0.55)) * vec2(aspect, 1.0);
        float wobble = 0.035 * sin(p.x * 13.0 + time * 1.7) + 0.035 * sin(p.y * 15.0 - time * 1.3);
        float m = texture2D(mask, vUv).r + wobble;
        float circle = open * (length(vec2(aspect, 1.0)) * 0.62 + 0.2) - length(p) + wobble * 0.7;
        float show = max(smoothstep(0.30, 0.33, m), smoothstep(0.0, 0.008, circle) * step(0.001, open));
        float edge = smoothstep(0.285, 0.302, m) * (1.0 - show);
        vec3 outsideColor = mix(texture2D(a, vUv).rgb, vec3(1.0), edge * 0.85);
        gl_FragColor = vec4(mix(outsideColor, texture2D(b, vUv).rgb, show), 1.0);
      }`
  });

  // ---------- movement ----------
  const pointer = { x: 0.5, y: 0.55, oldX: 0.5, oldY: 0.55, active: false, last: -9999 };
  let open = 0, openGoal = 0, sinceStep = 0;
  let last = 0, frame = 0, visible = true;
  let look = { x: 0, y: 0 };

  function paintStep(time) {
    // When nobody touches it, a slow line shows what the robot can do
    const idle = time - pointer.last > 2600;
    if (idle && openGoal === 0 && !noMotion) {
      const t = time / 1000;
      pointer.x = 0.5 + 0.2 * Math.sin(t * 0.9) * Math.min(1, 1.5 / camera.aspect + 0.3);
      pointer.y = 0.6 + 0.2 * Math.sin(t * 1.7);
      look = { x: (pointer.x - 0.5) * 1.6, y: (0.55 - pointer.y) * 1.6 };
      if (!pointer.active) { pointer.oldX = pointer.x; pointer.oldY = pointer.y; }
      pointer.active = true;
    }
    paint.uniforms.old.value = maskNow.texture;
    paint.uniforms.from.value.set(pointer.oldX, pointer.oldY);
    paint.uniforms.to.value.set(pointer.x, pointer.y);
    paint.uniforms.size.value = pointer.active && (idle || time - pointer.last < 120) ? 0.17 : 0;
    paint.uniforms.time.value = time / 1000;
    flat.material = paint;
    renderer.setRenderTarget(maskNext);
    renderer.render(flatScene, flatCamera);
    [maskNow, maskNext] = [maskNext, maskNow];
    pointer.oldX = pointer.x;
    pointer.oldY = pointer.y;
  }

  function drawFrame(time) {
    frame = 0;
    const seconds = Math.min(0.1, (time - last) / 1000 || 0.016);
    last = time;
    const speed = noMotion ? 1 : 1 - Math.pow(0.004, seconds);
    open += (openGoal - open) * (noMotion ? 1 : 1 - Math.pow(0.03, seconds));
    if (openGoal === 0 && open < 0.004) open = 0;

    // both heads turn together
    headA.rotation.y += (look.x * 0.42 - headA.rotation.y) * speed;
    headA.rotation.x += (look.y * 0.2 - headA.rotation.x) * speed;
    headA.position.y = noMotion ? 0 : Math.sin(time / 1100) * 0.045;
    headB.rotation.copy(headA.rotation);
    headB.position.copy(headA.position);
    eyes.forEach((eye, i) => {
      eye.position.x = (i ? 0.64 : -0.64) + look.x * 0.12;
      eye.position.y = 0.1 - look.y * 0.09;
      eye.scale.y = !noMotion && time % 4100 < 140 ? 0.12 : 1;
    });
    signals.forEach((signal, i) => {
      const step = noMotion ? 0.5 : (time / 1500 + i / 3) % 1;
      signal.position.y = -2.2 + step * 1.4;
    });

    sinceStep += seconds;
    for (let n = 0; sinceStep >= 1 / 60 && n < 6; n++) { sinceStep -= 1 / 60; paintStep(time); }
    if (sinceStep > 0.1) sinceStep = 0;

    renderer.setRenderTarget(pictureA);
    renderer.render(outside, camera);
    renderer.setRenderTarget(pictureB);
    renderer.render(inside, camera);
    mix.uniforms.mask.value = maskNow.texture;
    mix.uniforms.open.value = open;
    mix.uniforms.time.value = time / 1000;
    flat.material = mix;
    renderer.setRenderTarget(null);
    renderer.render(flatScene, flatCamera);
    if (visible && !document.hidden && !noMotion) draw();
  }

  function draw() {
    if (!frame) frame = requestAnimationFrame(drawFrame);
  }

  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    const ratio = Math.min(devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h, false);
    [pictureA, pictureB].forEach((t) => t.setSize(Math.round(w * ratio), Math.round(h * ratio)));
    [maskNow, maskNext].forEach((t) => t.setSize(Math.round((320 * w) / h), 320));
    camera.aspect = w / h;
    const distance = Math.max(13.2, 11.6 / camera.aspect);
    camera.position.set(0, 0.35, distance);
    camera.lookAt(0, 0.12, 0);
    camera.updateProjectionMatrix();
    paint.uniforms.aspect.value = mix.uniforms.aspect.value = camera.aspect;

    // make the words fit the width of the screen
    const seen = 2 * (distance + 2.4) * Math.tan((13 * Math.PI) / 180);
    const wide = Math.min(seen * camera.aspect, (seen * 2048) / 1100);
    wordsBack.scale.set(wide, (wide * 1100) / 2048, 1);
    wordsBack.visible = camera.aspect > 1.5;
    drawWords();
    draw();
  }

  function move(event) {
    const box = stage.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = 1 - (event.clientY - box.top) / box.height;
    const fresh = performance.now() - pointer.last > 400;
    pointer.x = x;
    pointer.y = y;
    if (fresh) { pointer.oldX = x; pointer.oldY = y; }
    pointer.active = true;
    pointer.last = performance.now();
    look = { x: (x - 0.5) * 2, y: (0.55 - y) * 2 };
    draw();
  }
  stage.addEventListener("pointermove", move);
  stage.addEventListener("pointerdown", move);

  lookButton.addEventListener("click", () => {
    openGoal = openGoal ? 0 : 1;
    lookButton.textContent = openGoal ? "Close it" : "Look inside";
    lookButton.setAttribute("aria-pressed", openGoal === 1);
    draw();
  });

  new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
    if (visible) draw();
  }).observe(stage);
  document.addEventListener("visibilitychange", draw);
  new ResizeObserver(resize).observe(stage);
  resize();

  // Draw the words again when the font has arrived
  const fontReady = () => document.fonts.load("700 40px 'Albert Sans'").then(resize);
  if (document.readyState === "complete") fontReady();
  else addEventListener("load", fontReady);
}

try {
  startRobot();
} catch (error) {
  console.warn("3D is not available:", error);
  stage.style.visibility = "hidden";
  lookButton.hidden = true;
}
