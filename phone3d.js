// 3D iPhone for the Mosaico project. Loaded by site.js only when the project is about to appear.
// The model is built here with code, so there is no 3D file to download or license.
import * as THREE from "./vendor/three/three.module.min.js";

const BODY = { w: 7.15, h: 15.02, r: 1.22 };
const SCREEN = { w: 6.7, h: 14.57, r: 1.0 };
const REST_YAW = -0.42;
const REST_PITCH = 0.06;
const TURN = Math.PI * 2;
const SLOW_FRAME_MS = 34; // under about 30 frames per second

function roundedRect({ w, h, r }) {
  const x = -w / 2;
  const y = -h / 2;
  const s = new THREE.Shape();
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0);
  s.lineTo(x + w, y + h - r);
  s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2);
  s.lineTo(x + r, y + h);
  s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
  s.lineTo(x, y + r);
  s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
  return s;
}

function slab(size, depth, bevel, material) {
  const inner = { w: size.w - bevel * 2, h: size.h - bevel * 2, r: size.r - bevel };
  const geometry = new THREE.ExtrudeGeometry(roundedRect(inner), {
    depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 4, curveSegments: 20,
  });
  geometry.translate(0, 0, -depth / 2);
  return new THREE.Mesh(geometry, material);
}

// ShapeGeometry uses x and y as texture coordinates; this stretches them to 0..1.
function flat(size, material) {
  const geometry = new THREE.ShapeGeometry(roundedRect(size), 24);
  const { position, uv } = geometry.attributes;
  for (let i = 0; i < position.count; i += 1) {
    uv.setXY(i, position.getX(i) / size.w + 0.5, position.getY(i) / size.h + 0.5);
  }
  return new THREE.Mesh(geometry, material);
}

function buildPhone(texture) {
  const phone = new THREE.Group();
  const metal = new THREE.MeshStandardMaterial({ color: 0x9a999b, metalness: 1, roughness: 0.3 });
  const back = new THREE.MeshStandardMaterial({ color: 0x8e8e93, metalness: 0.25, roughness: 0.55 });
  const black = new THREE.MeshStandardMaterial({ color: 0x050505, metalness: 0.4, roughness: 0.15 });
  const glass = new THREE.MeshStandardMaterial({ color: 0x0b0f1c, metalness: 0.9, roughness: 0.08 });

  phone.add(slab(BODY, 0.6, 0.11, metal));
  const add = (mesh, x, y, z, turned) => {
    mesh.position.set(x, y, z);
    if (turned) mesh.rotation.y = Math.PI;
    phone.add(mesh);
  };
  add(flat({ w: BODY.w - 0.2, h: BODY.h - 0.2, r: BODY.r - 0.1 }, black), 0, 0, 0.415);
  add(flat(SCREEN, new THREE.MeshBasicMaterial({ map: texture, toneMapped: false })), 0, 0, 0.422);
  add(flat({ w: BODY.w - 0.2, h: BODY.h - 0.2, r: BODY.r - 0.1 }, back), 0, 0, -0.415, true);

  // Back of the phone: positive x here is the left side for whoever looks at it from behind.
  add(slab({ w: 3.5, h: 3.6, r: 0.85 }, 0.14, 0.05, back), 1.62, 5.45, -0.5);
  for (const [x, y] of [[2.45, 6.3], [2.45, 4.6], [0.95, 5.45]]) {
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.72, 0.22, 40), metal);
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.24, 40), glass);
    for (const part of [ring, lens]) {
      part.rotation.x = Math.PI / 2;
      part.position.set(x, y, -0.68);
      phone.add(part);
    }
  }

  const button = (x, y, h) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(0.12, h, 0.3), metal);
    mesh.position.set(x, y, 0);
    phone.add(mesh);
  };
  const side = BODY.w / 2 + 0.02;
  button(-side, 4.5, 0.6);
  button(-side, 3.0, 1.1);
  button(-side, 1.6, 1.1);
  button(side, 2.6, 1.8);
  return phone;
}

// Soft white lights reflected on the phone, so it looks gray from every side.
function buildReflections(renderer) {
  const room = new THREE.Scene();
  room.background = new THREE.Color(0x2a2a2c);
  const panel = (color, strength, x, y, z, w, h) => {
    const material = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(strength), side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), material);
    mesh.position.set(x, y, z);
    mesh.lookAt(0, 0, 0);
    room.add(mesh);
  };
  panel(0xffffff, 1.6, 0, 3, 13, 16, 16);
  panel(0xffffff, 5, -9, 4, 5, 4, 14);
  panel(0xffffff, 3, 0, 11, 2, 12, 4);
  panel(0xffffff, 1.2, 10, -1, -2, 3, 14);
  panel(0xffffff, 2, -6, 0, -9, 5, 12);
  panel(0xffffff, 3, 6, 5, -9, 6, 8);
  const generator = new THREE.PMREMGenerator(renderer);
  const map = generator.fromScene(room, 0.04).texture;
  generator.dispose();
  return map;
}

/**
 * Shows the phone inside `stage`. Calls `onFail` when the device cannot keep a smooth animation,
 * so the page can go back to the plain image.
 */
export async function mount(stage, imageUrl, onFail) {
  const texture = await new THREE.TextureLoader().loadAsync(imageUrl);
  texture.colorSpace = THREE.SRGBColorSpace;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const canvas = renderer.domElement;
  canvas.className = "phone3d";
  stage.append(canvas);

  const scene = new THREE.Scene();
  scene.environment = buildReflections(renderer);
  const camera = new THREE.PerspectiveCamera(28, 1, 1, 100);
  const phone = buildPhone(texture);
  scene.add(phone);

  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let yaw = calm ? REST_YAW : REST_YAW - Math.PI;
  let pitch = REST_PITCH;
  let targetYaw = REST_YAW;
  let targetPitch = REST_PITCH;
  let drag = null;
  let held = false; // after a drag, the phone stays where it was left until the mouse goes away
  let visible = false;
  let frame = 0;
  let lastTime = 0;
  let dead = false;
  const samples = [];

  function fail() {
    if (dead) return;
    dead = true;
    cancelAnimationFrame(frame);
    watcher.disconnect();
    resizer.disconnect();
    renderer.dispose();
    canvas.remove();
    onFail();
  }

  function tooSlow(delta) {
    samples.push(delta);
    if (samples.length < 50) return false;
    samples.sort((a, b) => a - b);
    const median = samples[25];
    samples.length = 0;
    stage.dataset.frameMs = median.toFixed(1);
    return median > SLOW_FRAME_MS;
  }

  function draw(now) {
    frame = 0;
    if (dead || !visible) { lastTime = 0; return; }
    const delta = lastTime ? now - lastTime : 16;
    if (lastTime && delta < 250 && tooSlow(delta)) { fail(); return; }
    lastTime = now;
    const ease = 1 - Math.exp(-Math.min(delta, 100) / (drag ? 45 : 170));
    yaw += (targetYaw - yaw) * ease;
    pitch += (targetPitch - pitch) * ease;
    phone.rotation.set(pitch, yaw, 0);
    renderer.render(scene, camera);
    // Nothing moving means nothing to draw: the loop stops and the battery rests.
    if (Math.abs(targetYaw - yaw) + Math.abs(targetPitch - pitch) > 0.0005) wake();
    else lastTime = 0;
  }
  function wake() {
    if (!frame && !dead) frame = requestAnimationFrame(draw);
  }

  const resizer = new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = stage;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Far enough for the phone to fit in height and, when seen at any angle, in width.
    const half = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    camera.position.z = Math.max(17 / (2 * half), 8.6 / (2 * half * camera.aspect)) + 1;
    camera.updateProjectionMatrix();
    wake();
  });
  resizer.observe(stage);

  const watcher = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) wake();
  }, { threshold: 0.15 });
  watcher.observe(stage);

  // Same pose as the resting one, at the turn closest to where the phone is now.
  const restNear = (value) => REST_YAW + Math.round((value - REST_YAW) / TURN) * TURN;

  stage.addEventListener("pointermove", (event) => {
    if (drag && event.pointerId === drag.id) {
      targetYaw = drag.yaw + (event.clientX - drag.x) * 0.011;
      if (event.pointerType === "mouse") {
        targetPitch = THREE.MathUtils.clamp(drag.pitch + (event.clientY - drag.y) * 0.005, -0.5, 0.5);
      }
    } else if (event.pointerType === "mouse" && !calm && !held) {
      const box = stage.getBoundingClientRect();
      targetYaw = restNear(targetYaw) + ((event.clientX - box.left) / box.width - 0.5) * 0.9;
      targetPitch = REST_PITCH + ((event.clientY - box.top) / box.height - 0.5) * 0.35;
    }
    wake();
  });
  stage.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, yaw: targetYaw, pitch: targetPitch };
    held = true;
    stage.setPointerCapture(event.pointerId);
  });
  const release = () => { drag = null; };
  stage.addEventListener("pointerup", release);
  stage.addEventListener("pointercancel", release);
  stage.addEventListener("pointerleave", (event) => {
    if (drag || event.pointerType !== "mouse") return;
    held = false;
    targetYaw = restNear(targetYaw);
    targetPitch = REST_PITCH;
    wake();
  });
  stage.addEventListener("keydown", (event) => {
    const step = { ArrowLeft: -0.4, ArrowRight: 0.4 }[event.key];
    if (!step) return;
    event.preventDefault();
    targetYaw += step;
    wake();
  });
  canvas.addEventListener("webglcontextlost", fail);
}
