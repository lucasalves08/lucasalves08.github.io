// Traduções PT ↔ EN. O texto em português fica no próprio HTML;
// aqui ficam só as versões em inglês.
const en = {
  "nav.projects": "Projects",
  "nav.experience": "Experience",
  "nav.skills": "Skills",
  "nav.contact": "Contact",
  "hero.eyebrow": "iOS Developer · Brazil · Remote",
  "hero.lead": "7+ years building native apps for the Apple ecosystem with Swift, SwiftUI and UIKit, focused on quality, testing and architecture a team can keep evolving.",
  "hero.cta": "See projects",
  "hero.cv": "Download résumé (PT)",
  "projects.title": "Projects",
  "projects.status": "In progress",
  "projects.sdui.desc": "A digital banking home screen built with Server Driven UI: the server sends JSON describing the balance, shortcuts, banners and carousels, and the app renders it natively. Includes Remote Config to toggle sections, offline cache and automated tests.",
  "projects.code": "View code on GitHub →",
  "exp.title": "Experience",
  "exp.now": "present",
  "exp.v.roles": "Technical Assistant → Junior Developer → Mid-level iOS Developer",
  "exp.v.1": "Led the refactoring of critical legacy code, reducing technical debt and increasing team productivity.",
  "exp.v.2": "Introduced SwiftUI and Swift Concurrency to the project, modernizing the app's architecture.",
  "exp.v.3": "Built a unit and UI test suite with XCTest, reducing production bugs.",
  "exp.v.4": "Mentor junior and mid-level developers through code reviews focused on quality, performance and SOLID.",
  "exp.l.roles": "Intern → Mobile Developer",
  "exp.l.1": "Built features for native iOS (Swift) and Android (Java/Kotlin) apps, with screens backed by REST APIs.",
  "exp.l.2": "Hired as a developer at the end of the internship for above-average performance.",
  "skills.title": "Skills",
  "skills.lang": "Languages & UI",
  "skills.arch": "Architecture",
  "skills.quality": "Quality",
  "skills.data": "Data & networking",
  "skills.tools": "Tools",
  "skills.edu": "Education",
  "skills.edu.v": "B.Eng. Computer Engineering · FHO Uniararas · Advanced English",
  "contact.title": "Let's talk",
  "contact.text": "Open to iOS developer roles, in Brazil or remote.",
};

const nodes = document.querySelectorAll("[data-i18n]");
const pt = {};
nodes.forEach((el) => (pt[el.dataset.i18n] = el.textContent));

function apply(lang) {
  const dict = lang === "en" ? en : pt;
  nodes.forEach((el) => {
    const v = dict[el.dataset.i18n];
    if (v) el.textContent = v;
  });
  document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
  document.getElementById("lang").textContent = lang === "en" ? "PT" : "EN";
  localStorage.setItem("lang", lang);
}

const saved = localStorage.getItem("lang");
const initial = saved || (navigator.language.toLowerCase().startsWith("pt") ? "pt" : "en");
apply(initial);

document.getElementById("lang").addEventListener("click", () => {
  apply(document.documentElement.lang === "en" ? "pt" : "en");
});
