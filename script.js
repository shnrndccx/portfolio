const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.classList.toggle("active");
  navLinks.classList.toggle("open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.classList.remove("active");
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const homeViews = [
  document.querySelector(".hero"),
  document.querySelector(".ticker"),
];
const sectionViews = {
  about: document.querySelector("#about"),
  skills: document.querySelector("#skills"),
  projects: document.querySelector("#projects"),
  contact: document.querySelector("#contact"),
};

function showView(viewName) {
  const isHome = !sectionViews[viewName];

  homeViews.forEach((element) => {
    if (element) element.classList.toggle("view-hidden", !isHome);
  });

  Object.entries(sectionViews).forEach(([name, element]) => {
    if (element) element.classList.toggle("view-hidden", isHome || name !== viewName);
  });

  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.classList.toggle("active", link.dataset.view === viewName);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

navLinks.querySelectorAll("[data-view]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const viewName = link.dataset.view;
    history.replaceState(null, "", `#${viewName}`);
    showView(viewName);
  });
});

document.querySelectorAll(".hero-actions a").forEach((link) => {
  link.addEventListener("click", (event) => {
    const viewName = link.getAttribute("href")?.replace("#", "");
    if (sectionViews[viewName]) {
      event.preventDefault();
      history.replaceState(null, "", `#${viewName}`);
      showView(viewName);
    }
  });
});

document.querySelector(".brand").addEventListener("click", (event) => {
  event.preventDefault();
  history.replaceState(null, "", location.pathname);
  showView("home");
});

const initialView = location.hash.replace("#", "");
showView(sectionViews[initialView] ? initialView : "home");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
  observer.observe(element);
});

const contactButton = document.querySelector(".contact-button");
const contactPanel = document.querySelector("#contact-panel");

if (contactButton && contactPanel) {
  contactButton.addEventListener("click", () => {
    const isOpen = contactPanel.classList.toggle("open");
    contactPanel.setAttribute("aria-hidden", String(!isOpen));
    contactButton.setAttribute("aria-expanded", String(isOpen));
  });
}
