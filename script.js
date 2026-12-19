import * as THREE from "three";

// ---------- 3D hero scene: floating spice particles + glowing torus ----------
const canvas = document.getElementById("scene");
const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
camera.position.set(0, 0, 9);

// Central glowing ring (the "plate" motif)
const ring = new THREE.Mesh(
  new THREE.TorusGeometry(2.6, 0.16, 32, 140),
  new THREE.MeshStandardMaterial({ color: 0xff8c42, emissive: 0xcc5a1a, emissiveIntensity: 0.55, roughness: 0.3, metalness: 0.6 })
);
scene.add(ring);

// Inner spinning knot
const knot = new THREE.Mesh(
  new THREE.TorusKnotGeometry(1.05, 0.3, 140, 24),
  new THREE.MeshStandardMaterial({ color: 0xffb347, emissive: 0x8a4b16, emissiveIntensity: 0.35, roughness: 0.35, metalness: 0.5 })
);
scene.add(knot);

// Floating "spice" particles
const particleCount = 450;
const positions = new Float32Array(particleCount * 3);
for (let i = 0; i < particleCount; i++) {
  positions[i * 3] = (Math.random() - 0.5) * 22;
  positions[i * 3 + 1] = (Math.random() - 0.5) * 13;
  positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
}
const particleGeo = new THREE.BufferGeometry();
particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
const particles = new THREE.Points(
  particleGeo,
  new THREE.PointsMaterial({ color: 0xffc98a, size: 0.055, transparent: true, opacity: 0.85 })
);
scene.add(particles);

scene.add(new THREE.AmbientLight(0xffffff, 0.55));
const keyLight = new THREE.PointLight(0xffa050, 60);
keyLight.position.set(4, 3, 5);
scene.add(keyLight);
const rimLight = new THREE.PointLight(0xff6b35, 35);
rimLight.position.set(-5, -2, 3);
scene.add(rimLight);

// Mouse parallax
let targetX = 0, targetY = 0;
window.addEventListener("pointermove", (e) => {
  targetX = (e.clientX / window.innerWidth - 0.5) * 0.9;
  targetY = (e.clientY / window.innerHeight - 0.5) * 0.6;
});

function resize() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
window.addEventListener("resize", resize);
resize();

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const t = clock.getElapsedTime();
  if (!reduceMotion) {
    ring.rotation.x = t * 0.35;
    ring.rotation.y = t * 0.5;
    knot.rotation.x = -t * 0.4;
    knot.rotation.y = t * 0.6;
    knot.position.y = Math.sin(t * 1.2) * 0.18;
    particles.rotation.y = t * 0.045;
    camera.position.x += (targetX * 2.2 - camera.position.x) * 0.04;
    camera.position.y += (-targetY * 1.6 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
  }
  renderer.render(scene, camera);
}
animate();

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
