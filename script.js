const gsap = window.gsap;
const ScrollTrigger = window.ScrollTrigger;

const selectors = {
  modeToggle: "#modeToggle",
  menuToggle: "#menuToggle",
  mobileMenu: "#mobileMenu",
  loader: ".loader",
  loadText: ".load-text",
  loadProgress: ".load-progress",
  cursor: ".cursor",
  cursorFollower: ".cursor-follower",
  nav: "nav",
  heroTitle: ".hero-title",
  heroSubtitle: ".hero-subtitle",
  heroDescription: ".hero-description",
  firstButton: ".firstbutton"
};

const elements = {};


function cacheElements() {
  for (const key in selectors) {
    elements[key] = document.querySelector(selectors[key]);
  }
}

// set body mode and save it
function setBodyMode(mode) {
  document.body.setAttribute("data-mode", mode);
  localStorage.setItem("mode", mode);
}

// animate toggle switch feedback
function animateToggleSwitch(toggle) {
  gsap.to(toggle, {
    scale: 0.9,
    duration: 0.3,
    yoyo: true,
    repeat: 1,
    ease: "power2.inOut"
  });
}

// toggle mobile menu
function toggleMobileMenu() {
  const { menuToggle, mobileMenu } = elements;
  menuToggle.classList.toggle("active");
  mobileMenu.classList.toggle("active");
  document.body.style.overflow = mobileMenu.classList.contains("active") ? "hidden" : "";
}

// cursor animations (desktop only)
function initCursorAnimations() {
  const { cursor, cursorFollower } = elements;
  if (!cursor || !cursorFollower) return;

  document.addEventListener("mousemove", (e) => {
    gsap.to(cursor, {
      x: e.clientX - 10,
      y: e.clientY - 10,
      duration: 0.1
    });
    gsap.to(cursorFollower, {
      x: e.clientX - 20,
      y: e.clientY - 20,
      duration: 0.2
    });
  });
}

// loading screen animation
function initLoader() {
  const { loader, loadText, loadProgress } = elements;

  gsap.to(loadText, {
    opacity: 1,
    duration: 0.7,
    ease: "power2.out"
  });

  gsap.to(loadProgress, {
    width: "100%",
    duration: 2,
    ease: "power2.inOut",
    onComplete: () => {
      gsap.to(loader, {
        opacity: 0,
        duration: 0.7,
        onComplete: () => {
          loader.style.display = "none";
          initAnimations();
        }
      });
    }
  });
}

// initial hero + nav animations
function initAnimations() {
  gsap.to(elements.nav, {
    y: 0,
    duration: 1,
    ease: "power3.out"
  });

  const heroAnimations = [
    { selector: elements.heroTitle, duration: 1.2, delay: 0 },
    { selector: elements.heroSubtitle, duration: 0.8, delay: -0.5 },
    { selector: elements.heroDescription, duration: 0.8, delay: -0.3 },
    { selector: elements.firstButton, duration: 0.8, delay: -0.5 }
  ];

  const heroTl = gsap.timeline();

  heroAnimations.forEach(({ selector, duration, delay }) => {
    heroTl.to(selector, {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      duration,
      ease: "power3.out"
    }, `+=${delay}`);
  });
}

// language translation code
const translations = {
  en: {
    home: "Home",
    about: "About",
    projects: "Projects",
    contact: "Contact",
    heroTitle: "Shivansh Walia",
    heroSubtitle: "Web Developer",
    heroDescription: "Hi, I am an ICT student in Karelia University of Applied Science",
    viewWork: "View My Work",
    aboutTitle: "About Me",
    aboutText:
      "I am an ICT student with a strong passion for computers and technology. In addition to my academic interests, I enjoy playing cricket, watching documentaries, and traveling to new places. These hobbies not only help me relax but also broaden my perspective and inspire creativity. I’m always eager to explore new ideas, stay updated with technological advancements.",
    projectTitle: "My Projects",
    project1: "Sorting Visualizer",
    project2: "Calculator and Hypotenuse Finder",
    contactTitle: "Contact Me",
    contactSnap: "👻 Add me on Snapchat"
  },
  fi: {
    home: "Koti",
    about: "Tietoa minusta",
    projects: "Projektit",
    contact: "Yhteystiedot",
    heroTitle: "Shivansh Walia",
    heroSubtitle: "Verkkokehittäjä",
    heroDescription: "Hei, olen ICT-opiskelija Karelia-ammattikorkeakoulussa",
    viewWork: "Katso projektini",
    aboutTitle: "Tietoa minusta",
    aboutText:
      "Olen ICT-opiskelija, jolla on vahva intohimo tietokoneisiin ja teknologiaan. Opintojeni ohella nautin kriketin pelaamisesta, dokumenttien katselusta ja matkustamisesta uusiin paikkoihin. Nämä harrastukset auttavat minua rentoutumaan ja laajentavat näkökulmaani sekä inspiroivat luovuutta. Olen aina innokas tutkimaan uusia ideoita ja pysymään ajan tasalla teknologian kehityksestä.",
    projectTitle: "Projektini",
    project1: "Järjestämisen visualisoija",
    project2: "Laskin ja hypotenuusan laskin",
    contactTitle: "Ota yhteyttä",
    contactSnap: "👻 Lisää minut Snapchatissa"
  }
};

// set the page language dynamically
function setLanguage(lang) {
  localStorage.setItem("lang", lang);
  document.documentElement.setAttribute("data-lang", lang);

  const t = translations[lang];

  // navigation links
  const navLinks = document.querySelectorAll("nav .options a");
  navLinks[0].textContent = t.home;
  navLinks[1].textContent = t.about;
  navLinks[2].textContent = t.projects;
  navLinks[3].textContent = t.contact;

  // mobile menu
  const mobileLinks = document.querySelectorAll("#mobileMenu a");
  mobileLinks[0].textContent = t.home;
  mobileLinks[1].textContent = t.about;
  mobileLinks[2].textContent = t.projects;
  mobileLinks[3].textContent = t.contact;

  // hero section
  elements.heroTitle.textContent = t.heroTitle;
  elements.heroSubtitle.textContent = t.heroSubtitle;
  elements.heroDescription.textContent = t.heroDescription;
  elements.firstButton.textContent = t.viewWork;

  // about section
  document.querySelector("#about h2").textContent = t.aboutTitle;
  document.querySelector("#about p").textContent = t.aboutText;

  // projects section
  document.querySelector("#projects h2").textContent = t.projectTitle;
  document.querySelectorAll("#projects .project-button span")[0].textContent = t.project1;
  document.querySelectorAll("#projects .project-button span")[1].textContent = t.project2;

  // contact section
  document.querySelector("#contact h2").textContent = t.contactTitle;
  document.querySelector("#contact .snapchat-button").textContent = t.contactSnap;

  // update language toggle label
  document.querySelector("#langToggle .lang-text").textContent = lang.toUpperCase();
}

// --- initialize Everything ---
function init() {
  cacheElements();

  // mode toggle
  const savedMode = localStorage.getItem("mode") || "dark";
  setBodyMode(savedMode);

  elements.modeToggle.addEventListener("click", () => {
    const currentMode = document.body.getAttribute("data-mode");
    const newMode = currentMode === "dark" ? "light" : "dark";
    setBodyMode(newMode);
    animateToggleSwitch(elements.modeToggle);
  });

  // mobile menu toggle
  elements.menuToggle.addEventListener("click", toggleMobileMenu);

  // cursor animations (desktop only)
  if (window.innerWidth > 768) {
    initCursorAnimations();
  }

  // language toggle
  const langToggle = document.querySelector("#langToggle");
  const savedLang = localStorage.getItem("lang") || "en";
  setLanguage(savedLang);

  langToggle.addEventListener("click", () => {
    const current = localStorage.getItem("lang") || "en";
    const next = current === "en" ? "fi" : "en";
    setLanguage(next);

    // small animation feedback
    gsap.fromTo(langToggle, { scale: 0.9 }, { scale: 1, duration: 0.3, ease: "power2.out" });
  });

  // start loader animation
  window.addEventListener("load", initLoader);
}

// start initialization
init();
