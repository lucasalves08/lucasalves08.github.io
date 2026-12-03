// Traduções PT ↔ EN. O texto em português fica no próprio HTML;
// aqui ficam só as versões em inglês.
const en = {
  "nav.about": "About",
  "nav.projects": "Projects",
  "nav.experience": "Experience",
  "nav.skills": "Skills",
  "nav.contact": "Contact",
  "hero.status": "Open to new opportunities",
  "hero.role": "iOS Developer",
  "hero.title": "Native iOS apps, with code a team can keep evolving.",
  "hero.lead": "I've been building for the Apple ecosystem for 7+ years. At Venturus I look after practically the whole iOS app: architecture, modernizing legacy code, testing and code review. I also build for the web and Android.",
  "hero.cta": "See projects",
  "hero.cv": "Download résumé (PT)",
  "hero.tests": "23 tests passing",
  "about.kicker": "About",
  "about.title": "From intern to modernizing apps in production",
  "about.p1": "I started in mobile in 2019 as an intern at Luxfacta, building features for iOS and Android apps. I was hired at the end of the internship and, that same year, joined Venturus, where I still work today.",
  "about.p2": "At Venturus I started as a Technical Assistant and grew to look after practically the whole iOS app. I led the refactoring of critical parts of the legacy code, brought SwiftUI and Swift Concurrency into the project and built the unit and UI test suite.",
  "about.p3": "What drives me most is leaving code better than I found it: clear architecture, tests that give confidence to ship, and code reviews that help the team grow. That's also why I mentor junior and mid-level developers.",
  "about.c1.t": "Modernization",
  "about.c1.d": "Refactoring legacy code and adopting SwiftUI and Swift Concurrency.",
  "about.c2.t": "Quality",
  "about.c2.d": "XCTest, XCUITest, SwiftLint and CI to catch the bug before the user does.",
  "about.c3.t": "Team",
  "about.c3.d": "Mentoring and code review focused on quality, performance and SOLID.",
  "projects.kicker": "Featured iOS project",
  "projects.title": "A banking home screen assembled by the server",
  "projects.status": "In progress",
  "projects.sdui.sub": "Server Driven UI in SwiftUI: the pattern large apps use to change screens without shipping a new version.",
  "psr.problem": "Problem",
  "psr.problem.t": "In a banking app, reordering the home screen or launching a banner usually means a new release, App Store review and waiting for users to update.",
  "psr.solution": "Solution",
  "psr.solution.t": "The server describes the screen as JSON (balance, shortcuts, banners and carousels) and the app turns each block into a native SwiftUI component. Sections can be switched off via Remote Config, and the last home is cached to work offline.",
  "psr.result": "Result",
  "psr.result.t": "The home changes by editing the JSON alone. Component types the app doesn't know yet are skipped without breaking older versions, and 23 tests (unit and UI) run in CI on every push.",
  "projects.code": "View code on GitHub",
  "projects.ci": "View CI",
  "more.kicker": "I also build for the web",
  "more.title": "Web projects",
  "more.live": "Live",
  "more.tibia.d": "A site with tools for Tibia players: the best charm per creature, a party finder for hunting, and hunt-session analysis (XP, profit and monsters per hour). It has sign-in, a database and end-to-end tests for every tool.",
  "more.open": "Open site",
  "more.private": "In use",
  "more.panel.bar": "quality dashboard",
  "more.panel.k3": "Progress",
  "more.panel.t": "Construction quality dashboard",
  "more.panel.d": "A web app for tracking construction quality, delivered and in daily use on a construction company's sites. It's now becoming a white-label product. It imports spreadsheets from the construction systems, shows inspection sheets (FVS), non-conformities and physical progress, and generates PDF reports. Only invited people can sign in, and the admin, editor and viewer permissions are enforced in the database itself.",
  "more.panel.note": "A commercial product, so the code isn't public.",
  "more.code": "Code",
  "exp.kicker": "Career",
  "exp.title": "Experience",
  "exp.now": "present",
  "exp.v.role": "iOS Developer",
  "exp.l.role": "Mobile Developer · iOS and Android",
  "exp.v.1": "Led the refactoring of critical parts of the legacy code, reducing technical debt and making the team more productive at shipping new features.",
  "exp.v.2": "Introduced SwiftUI and Swift Concurrency to the project, modernizing the architecture and how the team writes screens and asynchronous code.",
  "exp.v.3": "Built the unit and UI test suite with XCTest, which reduced the bugs reaching production.",
  "exp.v.4": "Mentor junior and mid-level developers through code reviews focused on quality, performance and SOLID principles.",
  "exp.l.1": "Built features for native iOS (Swift) and Android (Java/Kotlin) apps, connecting screens to REST APIs.",
  "exp.l.2": "Hired as a developer at the end of the internship for above-average performance.",
  "skills.kicker": "Stack",
  "skills.title": "Skills",
  "skills.lang": "Languages & UI",
  "skills.arch": "Architecture",
  "skills.quality": "Quality",
  "skills.data": "Data & networking",
  "skills.tools": "Tools",
  "skills.edu": "Education",
  "skills.edu.v": "B.Eng. Computer Engineering · FHO Uniararas · Advanced English",
  "contact.title": "Let's talk?",
  "contact.text": "I'm looking for an iOS developer role, in Brazil or remote, on a team that takes quality and product seriously. If that's your company, get in touch.",
  "contact.email": "Send an e-mail",
  "footer.made": "Hand-made, no framework.",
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

// Animação de entrada das seções ao rolar a página
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }),
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
