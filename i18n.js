// Traduções PT ↔ EN. O texto em português fica no próprio HTML;
// aqui ficam só as versões em inglês.
const en = {
  "page.title": "Lucas Santos · iOS Developer",
  "nav.about": "About",
  "nav.projects": "Projects",
  "nav.experience": "Experience",
  "nav.contact": "Contact",
  "hero.status": "Open to new opportunities",
  "hero.off1": "What if it's at your company?",
  "hero.off2": "Not even a coffee?",
  "hero.off3": "Wait, I haven't heard the offer",
  "hero.lead": "I build native iOS apps, and I work on the web too.",
  "hero.cta": "See projects",
  "hero.cv": "Download résumé (PT)",
  "hero.alt": "Home screen of the Mosaico app on an iPhone: balance, shortcuts, banners and offers",
  "about.title": "Mobile developer since 2019",
  "about.p1": "I started in 2019 as an intern at Luxfacta, working on iOS and Android apps. I was hired at the end of the internship and, that same year, joined Venturus, where I still work.",
  "about.p2": "At Venturus, I started as a Technical Assistant and now look after practically the whole iOS app.",
  "about.p3": "I like taking old code and making it easier to understand, test and change. I also mentor junior and mid-level developers on the team.",
  "about.p4": "I have a degree in Computer Engineering from FHO Uniararas and speak advanced English.",
  "projects.title": "Projects",
  "projects.code": "View code on GitHub",
  "projects.ci": "View tests in CI",
  "more.panel.t": "Construction quality dashboard",
  "more.panel.d": "A construction company's quality team imports three spreadsheets, and the dashboard compares what was planned, built and inspected. In the old system, each person imported the spreadsheets in their own browser. Now everyone works from the same data and sees only the sites they have access to.",
  "more.panel.note": "The code is private. The next step is to serve other construction companies.",
  "exp.title": "Experience",
  "exp.now": "Since 2019",
  "exp.v.role": "iOS Developer",
  "exp.l.role": "Mobile Developer · iOS and Android",
  "exp.l.1": "Built features for native iOS (Swift) and Android (Java/Kotlin) apps, connecting screens to REST APIs.",
  "exp.l.2": "Hired at the end of the internship for above-average performance.",
  "contact.title": "Let's talk?",
  "contact.text": "I'm looking for an iOS developer role, in Brazil or remote. If your company is hiring, get in touch.",
  "contact.email": "Send an e-mail",
  "hero.role": "iOS Developer",
  "hero.mail": "E-mail",
  "do.title": "What I do",
  "do.ios": "My job since 2019. I look after an app in production, with both new and legacy code.",
  "do.web": "Complete projects: database, login, screens and release.",
  "do.android": "I worked on native apps at my first job, in 2019.",
  "projects.mosaico.tag": "iOS · In progress",
  "projects.mosaico.pitch": "The home screen of a fictional digital bank, built from JSON sent by the server.",
  "projects.mosaico.d": "You can swap a banner or reorder the screen without publishing the app to the App Store again. If the connection drops, it shows the last saved screen. If a block arrives that this version doesn't know, it skips it and keeps working. 23 tests run in CI.",
  "projects.hint": "Drag to rotate",
  "projects.panel.tag": "Web · In testing",
  "projects.panel.pitch": "Shows which quality inspections a construction site should have done by now and hasn't.",
  "projects.side": "Personal project:",
  "projects.side.d": ", tools for Tibia players.",
  "more.panel.s1": "Site map: each row is a floor, each column is a service, and red marks what was left without an inspection.",
  "more.panel.s2": "Home: what needs attention on the site today.",
  "more.panel.s3": "Non-conformities: what failed, where, which supplier and for how many days.",
  "more.panel.label": "Dashboard screens, with fictional data",
  "carousel.prev": "Previous image",
  "carousel.next": "Next image",
  "more.panel.cap": "Drag sideways. Fictional data.",
  "exp.v.1": "I have been on the project since the beginning, from the Apple Pencil drawing toolbar in 2020 to the Mac version.",
  "exp.v.2": "Migrated the app to the scene-based life cycle. Without it, the app would not open on iOS 27 and the tests would not run.",
  "exp.v.3": "Fixed background uploads, which lost the login session when sending many images over a slow network.",
  "exp.v.4": "Introduced SwiftUI and @Observable into the UIKit app and planned the full migration in phases.",
  "exp.v.5": "Wrote most of the unit tests added in 2026. There are now more than 2,700.",
  "exp.v.6": "Mentor junior and mid-level developers in code reviews, mainly on quality, performance and SOLID.",
  "exp.v.app": "A corporate app for iPad and Mac, used to train computer vision models. People upload images, mark what appears in them with the Apple Pencil or the mouse, and use those marks to train the model.",
};

const nodes = document.querySelectorAll("[data-i18n]");
const pt = {};
nodes.forEach((el) => (pt[el.dataset.i18n] = el.textContent));
const labels = document.querySelectorAll("[data-i18n-aria]");
labels.forEach((el) => (pt[el.dataset.i18nAria] = el.ariaLabel));

function apply(lang) {
  const dict = lang === "en" ? en : pt;
  nodes.forEach((el) => {
    const v = dict[el.dataset.i18n];
    if (v) el.textContent = v;
  });
  labels.forEach((el) => {
    const v = dict[el.dataset.i18nAria];
    if (v) el.ariaLabel = v;
  });
  document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
  document.getElementById("lang").textContent = lang === "en" ? "PT" : "EN";
}

// First visit: Portuguese for anyone with Portuguese in the browser or in a Brazilian time zone, English for the rest.
const BRAZIL = /^America\/(Araguaina|Bahia|Belem|Boa_Vista|Campo_Grande|Cuiaba|Eirunepe|Fortaleza|Maceio|Manaus|Noronha|Porto_Velho|Recife|Rio_Branco|Santarem|Sao_Paulo)$/;
function detectLanguage(languages, timeZone) {
  const speaksPortuguese = languages.some((l) => l.toLowerCase().startsWith("pt"));
  return speaksPortuguese || BRAZIL.test(timeZone) ? "pt" : "en";
}

// A choice made with the button always wins.
apply(localStorage.getItem("lang") || detectLanguage(navigator.languages, Intl.DateTimeFormat().resolvedOptions().timeZone));

document.getElementById("lang").addEventListener("click", () => {
  const lang = document.documentElement.lang === "en" ? "pt" : "en";
  localStorage.setItem("lang", lang);
  apply(lang);
});

// Animação de entrada das seções ao rolar a página
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }),
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
