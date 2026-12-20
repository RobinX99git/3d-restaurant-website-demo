import * as THREE from "three";

// ---------- 3D hero: floating plate with rising steam, offset right ----------
const canvas = document.getElementById("scene");
const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
camera.position.set(0, 1.6, 11);
camera.lookAt(0, 0, 0);

const group = new THREE.Group();
scene.add(group);

// The plate: wide disc + golden rim
const plate = new THREE.Mesh(
  new THREE.CylinderGeometry(2.5, 1.7, 0.28, 64),
  new THREE.MeshStandardMaterial({ color: 0xf7ead2, roughness: 0.25, metalness: 0.15 })
);
group.add(plate);

const rim = new THREE.Mesh(
  new THREE.TorusGeometry(2.45, 0.07, 20, 90),
  new THREE.MeshStandardMaterial({ color: 0xffb347, emissive: 0x9a5a14, emissiveIntensity: 0.5, roughness: 0.3, metalness: 0.7 })
);
rim.rotation.x = Math.PI / 2;
rim.position.y = 0.14;
group.add(rim);

// The dish: golden dome (biryani mound)
const dish = new THREE.Mesh(
  new THREE.SphereGeometry(1.55, 48, 32, 0, Math.PI * 2, 0, Math.PI / 2),
  new THREE.MeshStandardMaterial({ color: 0xe08a2e, emissive: 0x6e3a0c, emissiveIntensity: 0.35, roughness: 0.55 })
);
dish.scale.y = 0.62;
dish.position.y = 0.12;
group.add(dish);

// Garnish: small colourful spheres orbiting the dish
const garnishColors = [0xd93a2b, 0x7fb069, 0xffd23f, 0xff8c42, 0xc75146, 0xa7c957];
const garnish = [];
for (let i = 0; i < 14; i++) {
  const s = new THREE.Mesh(
    new THREE.SphereGeometry(0.09 + Math.random() * 0.07, 20, 20),
    new THREE.MeshStandardMaterial({ color: garnishColors[i % garnishColors.length], roughness: 0.35, emissive: garnishColors[i % garnishColors.length], emissiveIntensity: 0.18 })
  );
  const angle = (i / 14) * Math.PI * 2;
  s.userData = { angle, radius: 2.1 + Math.random() * 0.7, speed: 0.25 + Math.random() * 0.3, bob: Math.random() * Math.PI * 2 };
  group.add(s);
  garnish.push(s);
}

// Soft round sprite texture for particles (steam + ambient sparkles)
function makeSpriteTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const ctx = c.getContext("2d");
  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.4, "rgba(255,255,255,0.5)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}
const sprite = makeSpriteTexture();

// Rising steam above the dish
const steamCount = 60;
const steamPos = new Float32Array(steamCount * 3);
const steamData = [];
for (let i = 0; i < steamCount; i++) {
  steamData.push({ x: (Math.random() - 0.5) * 1.6, y: Math.random() * 3.2, z: (Math.random() - 0.5) * 1.6, speed: 0.35 + Math.random() * 0.4, sway: Math.random() * Math.PI * 2 });
}
const steamGeo = new THREE.BufferGeometry();
steamGeo.setAttribute("position", new THREE.BufferAttribute(steamPos, 3));
const steam = new THREE.Points(steamGeo, new THREE.PointsMaterial({ map: sprite, color: 0xfff3e0, size: 0.55, transparent: true, opacity: 0.4, depthWrite: false }));
group.add(steam);

// Gentle ambient sparkles across the hero
const sparkleCount = 220;
const sparklePos = new Float32Array(sparkleCount * 3);
for (let i = 0; i < sparkleCount; i++) {
  sparklePos[i * 3] = (Math.random() - 0.5) * 26;
  sparklePos[i * 3 + 1] = (Math.random() - 0.5) * 14;
  sparklePos[i * 3 + 2] = -3 - Math.random() * 5;
}
const sparkleGeo = new THREE.BufferGeometry();
sparkleGeo.setAttribute("position", new THREE.BufferAttribute(sparklePos, 3));
const sparkles = new THREE.Points(sparkleGeo, new THREE.PointsMaterial({ map: sprite, color: 0xffc98a, size: 0.16, transparent: true, opacity: 0.7, depthWrite: false }));
scene.add(sparkles);

scene.add(new THREE.AmbientLight(0xffffff, 0.65));
const keyLight = new THREE.PointLight(0xffc98a, 90);
keyLight.position.set(5, 5, 6);
scene.add(keyLight);
const fillLight = new THREE.PointLight(0xff8c42, 40);
fillLight.position.set(-6, -1, 4);
scene.add(fillLight);

// Layout: plate sits right on wide screens, centred (and smaller) on phones
function layout() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  if (w > 900) {
    group.position.set(3.4, -0.4, 0);
    group.scale.setScalar(1);
  } else {
    group.position.set(0, 1.9, -1);
    group.scale.setScalar(0.72);
  }
}
window.addEventListener("resize", layout);
layout();

// Mouse parallax
let targetX = 0, targetY = 0;
window.addEventListener("pointermove", (e) => {
  targetX = (e.clientX / window.innerWidth - 0.5);
  targetY = (e.clientY / window.innerHeight - 0.5);
});

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const t = clock.getElapsedTime();
  if (!reduceMotion) {
    group.rotation.y = t * 0.35;
    group.position.y += Math.sin(t * 1.1) * 0.0016;
    garnish.forEach((s) => {
      const a = s.userData.angle + t * s.userData.speed;
      s.position.set(Math.cos(a) * s.userData.radius, 0.55 + Math.sin(t * 1.6 + s.userData.bob) * 0.22, Math.sin(a) * s.userData.radius);
    });
    const pos = steam.geometry.attributes.position.array;
    steamData.forEach((p, i) => {
      p.y += p.speed * 0.016;
      if (p.y > 3.4) p.y = 0.4;
      pos[i * 3] = p.x + Math.sin(t * 1.4 + p.sway) * 0.18;
      pos[i * 3 + 1] = 0.7 + p.y;
      pos[i * 3 + 2] = p.z;
    });
    steam.geometry.attributes.position.needsUpdate = true;
    sparkles.rotation.y = t * 0.02;
    camera.position.x += (targetX * 1.6 - camera.position.x) * 0.04;
    camera.position.y += (1.6 - targetY * 1.1 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
  }
  renderer.render(scene, camera);
}
animate();

// ---------- Theme colour picker ----------
const THEMES = {
  saffron: { key: 0xffc98a, fill: 0xff8c42, sparkle: 0xffc98a },
  chilli: { key: 0xffa08a, fill: 0xff5a3c, sparkle: 0xffa08a },
  mint: { key: 0xa8ecd8, fill: 0x2fbf9a, sparkle: 0xa8ecd8 },
  berry: { key: 0xdcc0ff, fill: 0xb06ee8, sparkle: 0xdcc0ff },
};
const themeDots = document.querySelectorAll(".theme-dot");
function applyTheme(name) {
  if (!THEMES[name]) name = "saffron";
  document.documentElement.dataset.theme = name;
  keyLight.color.setHex(THEMES[name].key);
  fillLight.color.setHex(THEMES[name].fill);
  sparkles.material.color.setHex(THEMES[name].sparkle);
  themeDots.forEach((d) => d.classList.toggle("active", d.dataset.theme === name));
  try { localStorage.setItem("dhaka-spice-theme", name); } catch (e) { /* private mode */ }
}
themeDots.forEach((d) => d.addEventListener("click", () => applyTheme(d.dataset.theme)));
applyTheme((() => { try { return localStorage.getItem("dhaka-spice-theme") || "saffron"; } catch (e) { return "saffron"; } })());

// ---------- Scroll reveal ----------
const observer = new IntersectionObserver(
  (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// ---------- Flavour profile quiz ----------
const quizButtons = document.querySelectorAll(".quiz-options button");
const quizResult = document.querySelector(".quiz-result");
const quizTitle = document.querySelector(".quiz-result-title");
const quizNote = document.querySelector(".quiz-result-note");
quizButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    quizButtons.forEach((b) => b.classList.remove("selected"));
    btn.classList.add("selected");
    quizTitle.textContent = "Your match: " + btn.dataset.dish;
    quizNote.textContent = btn.dataset.note;
    quizResult.hidden = false;
  });
});
