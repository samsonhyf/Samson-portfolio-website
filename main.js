const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const supportsFinePointer = window.matchMedia("(pointer: fine)").matches;
const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector("#mobile-menu");
const navLinks = [...document.querySelectorAll("[data-nav-link]")];
const desktopNavLinks = [...document.querySelectorAll(".nav-links [data-nav-link]")];
const navLinksWrap = document.querySelector(".nav-links");
const navActivePill = document.querySelector(".nav-active-pill");
const sections = [...document.querySelectorAll(".section[id]")];
const glowCards = [...document.querySelectorAll(".glow-card")];
const projectCards = [...document.querySelectorAll("[data-project-card]")];
const projectDetailTriggers = [...document.querySelectorAll("[data-project-detail-trigger]")];
const projectDetailModal = document.querySelector("[data-project-detail-modal]");
const projectDetailScroll = document.querySelector("[data-project-detail-scroll]");
const projectDetailCloseControls = [...document.querySelectorAll("[data-project-detail-close]")];
const revealItems = [...document.querySelectorAll(".reveal, .reveal-card")];
const cursorGlow = document.querySelector(".cursor-glow");
const projectDetailTitles = {
  "project-01": "AIGC FOOD APP",
  "project-02": "Medical Cart System",
  "project-03": "Assistance & Companion Robot",
  "project-04": "Product Design Aesthetics",
  "project-05": "Food Education",
  "project-06": "Packaging Design",
};
const projectDetailImages = {
  "project-01": [
    "./assets/project/detail/04-project-detail-AIGC FOOD APP-01.webp",
    "./assets/project/detail/04-project-detail-AIGC FOOD APP-02.webp",
    "./assets/project/detail/04-project-detail-AIGC FOOD APP-03.webp",
    "./assets/project/detail/04-project-detail-AIGC FOOD APP-04.webp",
    "./assets/project/detail/04-project-detail-AIGC FOOD APP-05.webp",
    "./assets/project/detail/04-project-detail-AIGC FOOD APP-06.webp",
    "./assets/project/detail/04-project-detail-AIGC FOOD APP-07.webp",
    "./assets/project/detail/04-project-detail-AIGC FOOD APP-08.webp",
    "./assets/project/detail/04-project-detail-AIGC FOOD APP-09.webp",
    "./assets/project/detail/04-project-detail-AIGC FOOD APP-10.webp",
    "./assets/project/detail/04-project-detail-AIGC FOOD APP-11.webp",
  ],
  "project-02": [
    "./assets/project/detail/04-project-detail-Medical Cart System-01.webp",
    "./assets/project/detail/04-project-detail-Medical Cart System-02.webp",
    "./assets/project/detail/04-project-detail-Medical Cart System-03.webp",
    "./assets/project/detail/04-project-detail-Medical Cart System-04.webp",
    "./assets/project/detail/04-project-detail-Medical Cart System-05.webp",
    "./assets/project/detail/04-project-detail-Medical Cart System-06.webp",
    "./assets/project/detail/04-project-detail-Medical Cart System-07.webp",
    "./assets/project/detail/04-project-detail-Medical Cart System-08.webp",
    "./assets/project/detail/04-project-detail-Medical Cart System-09.webp",
    "./assets/project/detail/04-project-detail-Medical Cart System-10.webp",
    "./assets/project/detail/04-project-detail-Medical Cart System-11.webp",
    "./assets/project/detail/04-project-detail-Medical Cart System-12.webp",
  ],
  "project-03": [
    "./assets/project/detail/04-project-detail-Assistance&Companion Robot-01.webp",
    "./assets/project/detail/04-project-detail-Assistance&Companion Robot-02.webp",
    "./assets/project/detail/04-project-detail-Assistance&Companion Robot-03.webp",
    "./assets/project/detail/04-project-detail-Assistance&Companion Robot-04.webp",
    "./assets/project/detail/04-project-detail-Assistance&Companion Robot-05.webp",
    "./assets/project/detail/04-project-detail-Assistance&Companion Robot-06.webp",
    "./assets/project/detail/04-project-detail-Assistance&Companion Robot-07.webp",
    "./assets/project/detail/04-project-detail-Assistance&Companion Robot-08.webp",
    "./assets/project/detail/04-project-detail-Assistance&Companion Robot-09.webp",
  ],
  "project-04": [
    "./assets/project/detail/04-project-detail-Product Design Aesthetics-01.webp",
    "./assets/project/detail/04-project-detail-Product Design Aesthetics-02.webp",
    "./assets/project/detail/04-project-detail-Product Design Aesthetics-03.webp",
    "./assets/project/detail/04-project-detail-Product Design Aesthetics-04.webp",
  ],
  "project-05": [
    "./assets/project/detail/04-project-detail-Food Education-01.webp",
    "./assets/project/detail/04-project-detail-Food Education-02.webp",
    "./assets/project/detail/04-project-detail-Food Education-03.webp",
    "./assets/project/detail/04-project-detail-Food Education-04.webp",
  ],
  "project-06": [
    "./assets/project/detail/04-project-detail-Packaging Design-01.webp",
    "./assets/project/detail/04-project-detail-Packaging Design-02.webp",
  ],
};
let navPillFrame = null;
let activeSectionId = window.location.hash.replace("#", "") || "home";
let activeDetailCard = null;
let lastProjectDetailTrigger = null;

function getDesktopNavLink(id) {
  return desktopNavLinks.find((link) => link.getAttribute("href") === `#${id}`);
}

function moveNavPill(target) {
  if (!navActivePill || !navLinksWrap || !target || window.innerWidth <= 900) return;

  const wrapRect = navLinksWrap.getBoundingClientRect();
  const targetRect = target.getBoundingClientRect();
  const x = targetRect.left - wrapRect.left;
  const y = targetRect.top - wrapRect.top;

  navActivePill.style.width = `${targetRect.width}px`;
  navActivePill.style.height = `${targetRect.height}px`;
  navActivePill.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  navActivePill.style.opacity = "1";
}

function requestNavPillMove(target = getDesktopNavLink(activeSectionId)) {
  if (!navActivePill) return;
  cancelAnimationFrame(navPillFrame);
  navPillFrame = requestAnimationFrame(() => moveNavPill(target));
}

function setActiveNav(id) {
  activeSectionId = id;

  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${id}`;
    link.classList.toggle("is-active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  requestNavPillMove();
}

function closeMobileMenu() {
  if (!menuToggle || !mobileMenu) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  mobileMenu.classList.remove("is-open");
}

function scrollToSection(hash) {
  const target = document.querySelector(hash);
  if (!target) return;

  target.scrollIntoView({
    behavior: prefersReducedMotion ? "auto" : "smooth",
    block: "start",
  });
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const hash = link.getAttribute("href");
    if (!hash || hash === "#") return;

    const target = document.querySelector(hash);
    if (!target) return;

    event.preventDefault();
    setActiveNav(target.id);
    scrollToSection(hash);
    history.pushState(null, "", hash);
    closeMobileMenu();
  });
});

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    mobileMenu.classList.toggle("is-open", !isOpen);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) closeMobileMenu();
    requestNavPillMove();
  });
}

setActiveNav(window.location.hash.replace("#", "") || "home");

desktopNavLinks.forEach((link) => {
  link.addEventListener("pointerenter", () => requestNavPillMove(link));
  link.addEventListener("focus", () => requestNavPillMove(link));
});

navLinksWrap?.addEventListener("pointerleave", () => requestNavPillMove());
navLinksWrap?.addEventListener("focusout", () => {
  requestAnimationFrame(() => {
    if (!navLinksWrap.contains(document.activeElement)) requestNavPillMove();
  });
});

window.addEventListener("load", () => requestNavPillMove());

if ("IntersectionObserver" in window && sections.length) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      const visibleEntries = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (visibleEntries[0]) setActiveNav(visibleEntries[0].target.id);
    },
    {
      threshold: [0.01, 0.18, 0.34, 0.5],
      rootMargin: "-35% 0px -50% 0px",
    },
  );

  sections.forEach((section) => sectionObserver.observe(section));
}

if (revealItems.length) {
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        });
      },
      {
        threshold: 0.16,
        rootMargin: "0px 0px -8% 0px",
      },
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  }
}

if (!prefersReducedMotion && supportsFinePointer) {
  glowCards.forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    });

    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--mouse-x", "50%");
      card.style.setProperty("--mouse-y", "50%");
    });
  });
}

if (cursorGlow && !prefersReducedMotion && supportsFinePointer) {
  let glowX = window.innerWidth / 2;
  let glowY = window.innerHeight / 2;
  let pointerX = glowX;
  let pointerY = glowY;
  let rafId = null;

  function renderCursorGlow() {
    glowX += (pointerX - glowX) * 0.16;
    glowY += (pointerY - glowY) * 0.16;
    cursorGlow.style.transform = `translate(${glowX - 140}px, ${glowY - 140}px)`;
    rafId = requestAnimationFrame(renderCursorGlow);
  }

  document.addEventListener("pointermove", (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    cursorGlow.classList.add("is-visible");
    if (!rafId) renderCursorGlow();
  });

  document.addEventListener("pointerleave", () => {
    cursorGlow.classList.remove("is-visible", "is-strong");
  });

  document
    .querySelectorAll("a, button, .info-card, .project-card, .strength-card, .contact-card")
    .forEach((item) => {
      item.addEventListener("mouseenter", () => cursorGlow.classList.add("is-strong"));
      item.addEventListener("mouseleave", () => cursorGlow.classList.remove("is-strong"));
    });
}

function setActiveDetailCard(card) {
  if (activeDetailCard && activeDetailCard !== card) {
    activeDetailCard.classList.remove("is-detail-active");
  }

  activeDetailCard = card;
  if (activeDetailCard) activeDetailCard.classList.add("is-detail-active");
}

function openProjectDetail(projectId, trigger) {
  const imagePaths = projectDetailImages[projectId];
  if (!projectDetailModal || !projectDetailScroll || !imagePaths?.length) return;

  const projectCard = document.querySelector(`[data-project-card][data-project-id="${projectId}"]`);
  setActiveDetailCard(projectCard);
  lastProjectDetailTrigger = trigger || null;
  projectDetailScroll.replaceChildren();

  imagePaths.forEach((src, index) => {
    const image = document.createElement("img");
    const imageNumber = String(index + 1).padStart(2, "0");
    image.src = src;
    image.alt = `${projectDetailTitles[projectId]} project detail ${imageNumber}`;
    image.decoding = "async";
    image.loading = index < 2 ? "eager" : "lazy";
    image.addEventListener("error", () => image.remove(), { once: true });
    projectDetailScroll.append(image);
  });

  projectDetailScroll.scrollTop = 0;
  projectDetailModal.classList.add("is-open");
  projectDetailModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("project-detail-open");

  const closeButton = projectDetailModal.querySelector(".project-detail-close");
  closeButton?.focus({ preventScroll: true });
}

function closeProjectDetail() {
  if (!projectDetailModal?.classList.contains("is-open")) return;

  projectDetailModal.classList.remove("is-open");
  projectDetailModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("project-detail-open");
  lastProjectDetailTrigger?.focus({ preventScroll: true });
}

projectDetailTriggers.forEach((trigger) => {
  trigger.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    openProjectDetail(trigger.dataset.projectDetailTrigger, trigger);
  });
});

projectDetailCloseControls.forEach((control) => {
  control.addEventListener("click", closeProjectDetail);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeProjectDetail();
});

projectCards.forEach((card) => {
  card.addEventListener("pointerenter", () => {
    if (activeDetailCard && activeDetailCard !== card) {
      activeDetailCard.classList.remove("is-detail-active");
      activeDetailCard = null;
    }

    const focusedProject = document.activeElement?.closest?.("[data-project-card]");
    if (supportsFinePointer && focusedProject && focusedProject !== card) {
      document.activeElement.blur();
    }
  });

  card.addEventListener("focusin", () => {
    if (activeDetailCard && activeDetailCard !== card) {
      activeDetailCard.classList.remove("is-detail-active");
      activeDetailCard = null;
    }
  });
});
