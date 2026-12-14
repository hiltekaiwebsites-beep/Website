/* ============================================================
   HILTEK CENTRE FOR AI & ROBOTICS — SITE SCRIPTS
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {

  /* ---------- MOBILE MENU ---------- */
  const btn = document.getElementById("menuBtn");
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("overlay");

  function closeMenu() {
    sidebar?.classList.add("translate-x-full-js");
    sidebar.style.transform = "translateX(100%)";
    overlay.style.opacity = "0";
    overlay.style.pointerEvents = "none";
  }
  function openMenu() {
    sidebar.style.transform = "translateX(0)";
    overlay.style.opacity = "1";
    overlay.style.pointerEvents = "auto";
  }
  btn?.addEventListener("click", () => {
    const isOpen = sidebar.style.transform === "translateX(0px)";
    isOpen ? closeMenu() : openMenu();
  });
  overlay?.addEventListener("click", closeMenu);
  document.querySelectorAll("#sidebar .nav-link").forEach(l => l.addEventListener("click", closeMenu));

  /* ---------- ACTIVE NAV ON SCROLL ---------- */
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  function setActiveNav() {
    let current = "";
    const headerHeight = document.querySelector(".site-header")?.offsetHeight || 0;

    sections.forEach(section => {
      const sectionTop = section.offsetTop - headerHeight - 20;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute("id");
      }
    });

    if (!current) return;
    navLinks.forEach(link => {
      link.classList.remove("active-nav");
      if (link.getAttribute("href") === `#${current}`) link.classList.add("active-nav");
    });
  }
  window.addEventListener("scroll", setActiveNav);
  window.addEventListener("load", setActiveNav);

  /* ---------- HEADER SCROLL PROGRESS ---------- */
  const siteHeader = document.querySelector(".site-header");
  let scrollRaf = false;
  function updateScrollProgress() {
    scrollRaf = false;
    if (!siteHeader) return;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min((window.scrollY / maxScroll) * 100, 100) : 0;
    siteHeader.style.setProperty("--scroll-progress", `${pct.toFixed(2)}%`);
  }
  window.addEventListener("scroll", () => {
    if (!scrollRaf) {
      scrollRaf = true;
      requestAnimationFrame(updateScrollProgress);
    }
  }, { passive: true });
  updateScrollProgress();

  /* ---------- COUNTER ANIMATION ---------- */
  const counters = document.querySelectorAll(".counter");
  const counterObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const counter = entry.target;
      const target = +counter.getAttribute("data-target");
      const duration = 1400;
      const start = performance.now();

      function step(now) {
        const linear = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - linear, 3);
        counter.innerText = Math.floor(eased * target);
        if (linear < 1) requestAnimationFrame(step);
        else counter.innerText = target;
      }
      requestAnimationFrame(step);
      obs.unobserve(counter);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObserver.observe(c));

  /* ---------- ABOUT TABS ---------- */
  document.querySelectorAll("[data-tab-group]").forEach(group => {
    const buttons = group.querySelectorAll(".tab-btn");
    const contents = group.querySelectorAll(".tab-content");
    buttons.forEach(b => {
      b.addEventListener("click", () => {
        buttons.forEach(x => x.classList.remove("active-tab"));
        contents.forEach(x => x.classList.remove("active-content"));
        b.classList.add("active-tab");
        group.querySelector(`#${b.dataset.tab}`)?.classList.add("active-content");
      });
    });
  });

  /* ---------- PROGRAM TRACK TABS ---------- */
  const trackButtons = document.querySelectorAll(".track-tab-btn");
  const trackPanels = document.querySelectorAll(".track-panel");
  trackButtons.forEach(b => {
    b.addEventListener("click", () => {
      trackButtons.forEach(x => x.classList.remove("active-tab"));
      trackPanels.forEach(x => x.classList.remove("active-content"));
      b.classList.add("active-tab");
      document.getElementById(b.dataset.track)?.classList.add("active-content");
    });
  });

  /* ---------- REVEAL ON SCROLL (batch-staggered) ---------- */
  const legacyRevealEls = document.querySelectorAll(".reveal, .reveal-heading, .about-media, .about-copy, .admin-card");
  const staggerEls = document.querySelectorAll(".section-head, .why-card, .step-card, .news-card, .contact-card, .partner-cell");
  staggerEls.forEach(el => {
    if (!el.classList.contains("reveal")) el.classList.add("reveal-stagger");
  });

  const revealObserver = new IntersectionObserver((entries, obs) => {
    let batchIdx = 0;
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const delay = Math.min(batchIdx * 70, 350);
      batchIdx++;
      setTimeout(() => {
        entry.target.classList.add("active", "is-visible");
      }, delay);
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });

  legacyRevealEls.forEach(el => revealObserver.observe(el));
  staggerEls.forEach(el => revealObserver.observe(el));

  /* ---------- HERO SUBTLE PARALLAX ---------- */
  const heroEl = document.querySelector(".hero");
  const heroTraces = document.querySelector(".hero svg.traces");
  const heroGrid = document.querySelector(".hero-grid-bg");
  if (heroEl && (heroTraces || heroGrid) && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    heroEl.addEventListener("pointermove", e => {
      const rect = heroEl.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      if (heroTraces) heroTraces.style.transform = `translate3d(${(nx * 14).toFixed(1)}px, ${(ny * 10).toFixed(1)}px, 0)`;
      if (heroGrid) heroGrid.style.transform = `translate3d(${(nx * -8).toFixed(1)}px, ${(ny * -6).toFixed(1)}px, 0)`;
    });
  }

  /* ---------- POINTER SPOTLIGHT ON CARDS ---------- */
  document.querySelectorAll(".why-card, .achieve-card, .step-card, .news-card, .contact-card").forEach(card => {
    card.addEventListener("pointermove", e => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });

  /* ---------- STAGGERED CARD GROUPS (flip cards) ---------- */
  const flipCards = document.querySelectorAll(".flip-card");
  const flipObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  flipCards.forEach((card, i) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(24px)";
    card.style.transition = `all .7s cubic-bezier(.22,1,.36,1) ${i * 0.1}s`;
    flipObserver.observe(card);
  });

  /* ---------- TESTIMONIAL SLIDER ---------- */
  const testimonialViewport = document.getElementById("testimonialViewport");
  window.scrollTestimonials = (direction) => {
    if (!testimonialViewport) return;
    const scrollAmount = testimonialViewport.offsetWidth * 0.9;
    testimonialViewport.scrollBy({ left: direction * scrollAmount, behavior: "smooth" });
  };

  /* ---------- GALLERY SLIDER ---------- */
  const gItems = document.querySelectorAll(".g-item");
  let gIndex = 0;
  function showG(i) {
    gItems.forEach(el => el.classList.remove("active"));
    gIndex = (i + gItems.length) % gItems.length;
    gItems[gIndex]?.classList.add("active");
  }
  document.querySelector(".g-nav.prev")?.addEventListener("click", () => showG(gIndex - 1));
  document.querySelector(".g-nav.next")?.addEventListener("click", () => showG(gIndex + 1));
  if (gItems.length) {
    showG(0);
    setInterval(() => showG(gIndex + 1), 5000);
  }

  /* ---------- EVENTS TABS ---------- */
  window.showEventTab = function(tab) {
    document.querySelectorAll(".event-tab-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === tab));
    document.querySelectorAll(".event-grid").forEach(g => g.classList.toggle("active", g.id === "tab-" + tab));
    document.getElementById("events")?.scrollIntoView({ behavior: "smooth" });
  };

  /* ---------- APPLY-FOR-PROGRAM SHORTCUT ---------- */
  window.openForm = function (program) {
    localStorage.setItem("selectedProgram", program);
    window.location.href = "admission-form.html";
  };
});
