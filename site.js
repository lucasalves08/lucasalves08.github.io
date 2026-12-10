// Interactive pieces of the page. Everything here is optional: without it, the page shows plain images.
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const body = document.body;
const hero = document.querySelector(".hero");

// Marks on the body what is on screen, not counting the part behind the 68 px bar. style.css uses both classes.
function trackOnScreen(element, className) {
  const watcher = new IntersectionObserver(
    ([entry]) => body.classList.toggle(className, entry.isIntersecting),
    { rootMargin: "-68px 0px 0px" },
  );
  watcher.observe(element);
}
trackOnScreen(hero, "on-hero");
trackOnScreen(hero.querySelector("h1"), "big-name");

// The switch does not stay off: the hero goes dark, answers with a joke and lights up again.
const toggle = hero.querySelector(".switch");
const knob = toggle.querySelector("i");
const replies = [...toggle.querySelectorAll(".reply")];
let turn = 0;

function turnOff() {
  if (body.classList.contains("hero-off")) return;
  // The dark circle grows from the center of the knob.
  const k = knob.getBoundingClientRect();
  const h = hero.getBoundingClientRect();
  hero.style.setProperty("--x", `${k.left + k.width / 2 - h.left}px`);
  hero.style.setProperty("--y", `${k.top + k.height / 2 - h.top}px`);
  replies.forEach((reply, i) => reply.classList.toggle("now", i === turn));
  turn = (turn + 1) % replies.length;
  body.classList.add("hero-off");
  setTimeout(() => body.classList.remove("hero-off"), 2200);
}

// The knob follows the finger and comes back like a rubber band. Past a quarter of the switch, it turns off.
let start = null;
let distance = 0;
toggle.addEventListener("pointerdown", (event) => {
  if (event.button !== 0) return;
  start = event.clientX;
  distance = 0;
  toggle.setPointerCapture(event.pointerId);
  toggle.classList.add("dragging");
});
toggle.addEventListener("pointermove", (event) => {
  if (start === null || body.classList.contains("hero-off")) return;
  distance = event.clientX - start;
  const room = toggle.offsetWidth - toggle.offsetHeight;
  toggle.style.setProperty("--drag", `${distance > 0 ? Math.sqrt(distance) : Math.max(-room, distance)}px`);
});
const letGo = () => {
  if (start === null) return;
  start = null;
  toggle.classList.remove("dragging");
  toggle.style.removeProperty("--drag");
  if (distance < -toggle.offsetWidth / 4) turnOff();
};
toggle.addEventListener("pointerup", letGo);
toggle.addEventListener("pointercancel", () => { distance = 0; letGo(); });
// A drag also ends with a click, which does not count. Movements under 6 px are clicks.
toggle.addEventListener("click", () => {
  if (Math.abs(distance) <= 6) turnOff();
  distance = 0;
});

// Plan B for the 3D phone: the image tilts slightly with the mouse, using only CSS.
function tilt(stage) {
  if (calm) return;
  const phone = stage.querySelector(".phone");
  stage.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;
    const box = stage.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    phone.style.transform = `perspective(1100px) rotateY(${x * 24}deg) rotateX(${-y * 12}deg)`;
  });
  stage.addEventListener("pointerleave", () => { phone.style.transform = ""; });
}

const stage = document.querySelector("[data-phone3d]");
if (stage) {
  const planB = () => {
    stage.classList.remove("is-3d");
    stage.removeAttribute("tabindex");
    tilt(stage);
  };
  if (navigator.connection?.saveData) {
    planB();
  } else {
    // The 3D code is heavy, so it only downloads when the phone is close to appearing.
    const near = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      try {
        const { mount } = await import("./phone3d.js?v=3");
        await mount(stage, stage.querySelector("img").src, planB);
        stage.classList.add("is-3d");
        stage.tabIndex = 0;
      } catch {
        planB();
      }
    }, { rootMargin: "300px" });
    near.observe(stage);
  }
}

// Carousel: arrows, counter and dragging with the mouse. Swiping on touch screens already works without this code.
for (const carousel of document.querySelectorAll(".carousel")) {
  const list = carousel.querySelector(".slides");
  const slides = [...list.children];
  const [prev, next] = carousel.querySelectorAll(".arrow");
  const count = carousel.querySelector(".count");
  // How far the list scrolls to show a slide. The last one stops at the end of the list.
  const position = (i) => Math.min(slides[i].offsetLeft - slides[0].offsetLeft, list.scrollWidth - list.clientWidth);
  let current = 0;

  const update = () => {
    const distances = slides.map((_, i) => Math.abs(position(i) - list.scrollLeft));
    current = distances.indexOf(Math.min(...distances));
    count.textContent = `${current + 1} / ${slides.length}`;
    slides.forEach((slide, i) => slide.classList.toggle("off", i !== current));
    prev.disabled = current === 0;
    next.disabled = current === slides.length - 1;
  };
  const go = (i) => list.scrollTo({ left: position(i), behavior: calm ? "auto" : "smooth" });

  prev.addEventListener("click", () => go(current - 1));
  next.addEventListener("click", () => go(current + 1));
  list.addEventListener("scroll", update, { passive: true });

  // Dragging with the mouse. Movements under 6 px do not count.
  let drag = null;
  let moved = false;
  list.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    drag = { x: event.clientX, left: list.scrollLeft, from: current };
    moved = false;
  });
  list.addEventListener("pointermove", (event) => {
    if (!drag) return;
    const distance = event.clientX - drag.x;
    if (!moved && Math.abs(distance) < 6) return;
    if (!moved) {
      moved = true;
      list.setPointerCapture(event.pointerId);
      list.classList.add("dragging");
    }
    list.scrollLeft = drag.left - distance;
  });
  const drop = (event) => {
    if (!drag) return;
    const { x, from } = drag;
    drag = null;
    if (!moved) return;
    // A drag of at least 50 px changes the image, even if it did not reach the middle.
    const distance = event.clientX - x;
    let target = current;
    if (target === from && Math.abs(distance) > 50) target = from - Math.sign(distance);
    go(Math.max(0, Math.min(slides.length - 1, target)));
    // The list only snaps again after the movement ends, so it does not jump.
    setTimeout(() => { if (!drag) list.classList.remove("dragging"); }, calm ? 0 : 700);
  };
  list.addEventListener("pointerup", drop);
  list.addEventListener("pointercancel", drop);
  list.addEventListener("dragstart", (event) => event.preventDefault());

  prev.hidden = next.hidden = false;
  update();
}
