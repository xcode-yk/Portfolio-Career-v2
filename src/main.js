document.addEventListener("DOMContentLoaded", () => {
  initMotion();
  initHamburger();
  initScrollspy();
  initScrollReveal();
  initNavbarScroll();
  initSmoothScroll();
  if (isLocal()) initElementPicker();
  initContactForm();
  revealHeroItems();
  initHero();
  initAbout();
  initEducation();
  initImpactFx();
  initMangaFoundations();
});

function isLocal() {
  const host = window.location.hostname;
  return host === "localhost" || host === "127.0.0.1" || host === "";
}

function initMotion() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }

  if (reduced || typeof Lenis === "undefined") return;

  const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  window.__lenis = lenis;

  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  } else {
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }
}

function initHamburger() {
  const hamburger = document.getElementById("hamburger");
  const menu = document.getElementById("mobile-menu");
  if (!hamburger || !menu) return;

  hamburger.addEventListener("click", () => {
    menu.classList.toggle("hidden");
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.add("hidden");
    });
  });
}

function initScrollspy() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-50% 0px -50% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}

function initScrollReveal() {
  const elements = document.querySelectorAll(".anim-on-scroll, .section-head");
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("animated", entry.isIntersecting);
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
  );

  elements.forEach((el) => observer.observe(el));

  const expCards = document.querySelectorAll(".exp-card");
  if (expCards.length) {
    const expObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("in-view", entry.isIntersecting);
        });
      },
      { threshold: 0.2 }
    );
    expCards.forEach((card) => expObserver.observe(card));
  }
}

function initNavbarScroll() {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;

  let lastY = window.scrollY;
  let hideTimer = null;

  navbar.style.transition = "opacity 0.3s ease, transform 0.3s ease, background 0.3s ease";

  function show() {
    navbar.style.opacity = "1";
    navbar.style.transform = "translateY(0)";
  }

  function hide() {
    navbar.style.opacity = "0";
    navbar.style.transform = "translateY(-100%)";
  }

  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      if (y > 40 && y > lastY) {
        hide();
        clearTimeout(hideTimer);
      } else {
        show();
      }
      lastY = y;

      if (y > 40) {
        navbar.classList.add("bg-bg-primary/80", "backdrop-blur-xl", "shadow-sm");
      } else {
        navbar.classList.remove("bg-bg-primary/80", "backdrop-blur-xl", "shadow-sm");
      }

      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        if (window.scrollY > 40) show();
      }, 150);
    },
    { passive: true }
  );
}

function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');
  links.forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");
      if (targetId === "#") return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        if (window.__lenis) {
          window.__lenis.scrollTo(target, { offset: -72 });
        } else {
          target.scrollIntoView({ behavior: "smooth" });
        }
      }
    });
  });
}

function initElementPicker() {
  const btn = document.createElement("button");
  btn.id = "pick-btn";
  btn.textContent = "✎";
  btn.setAttribute("aria-label", "Pick element to edit");
  Object.assign(btn.style, {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    zIndex: "9999",
    width: "44px",
    height: "44px",
    borderRadius: "50%",
    background: "#F5F5F0",
    color: "#111111",
    fontSize: "18px",
    border: "none",
    cursor: "pointer",
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  });
  document.body.appendChild(btn);

  let picking = false;
  let current = null;

  const styleEl = document.createElement("style");
  styleEl.textContent =
    ".pick-hover{outline:2px solid #FFFFFF!important;outline-offset:2px!important;}";
  document.head.appendChild(styleEl);

  function cssPath(e) {
    const parts = [];
    let node = e;
    while (node && node.nodeType === 1) {
      let s = node.tagName.toLowerCase();
      if (node.id) {
        s += "#" + node.id;
      } else {
        const cls = (node.className && typeof node.className === "string")
          ? node.className.split(/\s+/).filter(Boolean).slice(0, 2).join(".")
          : "";
        if (cls) s += "." + cls;
        const kids = node.parentNode ? node.parentNode.children : [];
        if (kids.length > 1) {
          s += ":nth-child(" + (Array.prototype.indexOf.call(kids, node) + 1) + ")";
        }
      }
      parts.unshift(s);
      node = node.parentNode;
    }
    return parts.join(" > ");
  }

  function onHover(e) {
    if (current) current.classList.remove("pick-hover");
    current = e.target;
    current.classList.add("pick-hover");
  }

  function onClick(e) {
    e.preventDefault();
    e.stopPropagation();
    const sel = cssPath(e.target);
    const txt = (e.target.innerText || e.target.textContent || "").trim().slice(0, 150);
    const msg = "SELECTOR:\n" + sel + "\n\nTEXT:\n" + txt;
    navigator.clipboard.writeText(sel + "\n" + txt).catch(() => {});
    alert(msg);
    picking = false;
    btn.style.background = "#F5F5F0";
    document.removeEventListener("mouseover", onHover, true);
    document.removeEventListener("click", onClick, true);
    if (current) current.classList.remove("pick-hover");
  }

  btn.addEventListener("click", () => {
    if (picking) return;
    picking = true;
    btn.style.background = "#A3A3AB";
    document.addEventListener("mouseover", onHover, true);
    document.addEventListener("click", onClick, true);
  });
}

/* === TIKET 07: CONTACT === */
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const status = document.getElementById("cf-status");
  let sending = false;

  function showStatus(message, success) {
    status.textContent = message;
    status.classList.toggle("text-sage", success);
    status.classList.toggle("text-coral", !success);
    status.classList.remove("hidden");
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (sending) return;
    const btn = form.querySelector('button[type="submit"]');
    const original = btn.textContent;

    const data = new FormData(form);
    const payload = Object.fromEntries(data.entries());

    if (!(payload.name || "").trim()) {
      showStatus("Please fill in your name.", false);
      return;
    }

    const email = (payload.email || "").trim().toLowerCase();
    if (!email.endsWith("@gmail.com")) {
      showStatus(
        "Only Gmail addresses are accepted. Please use a Gmail address, or reach me on WhatsApp instead.",
        false
      );
      return;
    }

    sending = true;
    btn.disabled = true;
    btn.textContent = "Sending...";
    status.textContent = "";
    status.classList.add("hidden");

    try {
      const res = await fetch("https://formsubmit.co/ajax/ryan.fahri03@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await res.json().catch(() => null);
      // FormSubmit answers HTTP 200 even when it refuses a submission
      // (for example before the form is activated). Its JSON body carries
      // the real verdict in `success`, so res.ok alone is not proof.
      const delivered =
        res.ok && result && (result.success === "true" || result.success === true);

      if (delivered) {
        form.reset();
        if (window.__fxCheck) window.__fxCheck(btn);
        showStatus("Message sent successfully. I'll get back to you soon.", true);
      } else {
        if (result && result.message) {
          console.warn("[contact-form] FormSubmit refused the submission:", result.message);
        }
        showStatus(
          "Your message could not be sent, so it was not delivered. Please try again, or reach me on WhatsApp or by email.",
          false
        );
      }
    } catch (err) {
      showStatus(
        "Network error, so your message was not sent. Please check your connection and try again.",
        false
      );
    } finally {
      sending = false;
      btn.disabled = false;
      btn.textContent = original;
    }
  });
}

function initHeroVideo() {
  const hero = document.getElementById("hero");
  const video = document.getElementById("hero-video");
  if (!hero || !video) return;

  // Two tiers: sharp for desktop, light for small screens / data saver.
  // The ink plates are only fetched when no video can play, so a living
  // hero never pays for both.
  const small =
    window.matchMedia("(max-width: 820px)").matches ||
    (navigator.connection && navigator.connection.saveData);
  const tiers = small
    ? ["./assets/video/hero-loop-sm.webm", "./assets/video/hero-loop.webm"]
    : ["./assets/video/hero-loop.webm", "./assets/video/hero-loop-sm.webm"];

  const loadPlates = () => {
    hero.querySelectorAll("img.hero-layer[data-src]").forEach((img) => {
      img.src = img.dataset.src;
    });
  };

  // Direct src assignment (the scene videos proved this path plays);
  // a failed tier falls through on the error event, plates are last.
  let tier = 0;
  let retryArmed = false;
  const armPlayRetry = () => {
    if (retryArmed) return;
    retryArmed = true;
    const retry = () => video.play().catch(() => {});
    ["pointerdown", "keydown", "touchstart"].forEach((ev) =>
      window.addEventListener(ev, retry, { once: true, passive: true })
    );
  };

  video.addEventListener("error", () => {
    tier += 1;
    if (tier < tiers.length) {
      video.src = tiers[tier];
      video.load();
    } else {
      loadPlates();
    }
  });
  video.addEventListener("canplay", () => {
    hero.classList.add("has-video");
    video.play().catch(() => armPlayRetry());
  });

  video.src = tiers[0];
  video.load();
}

function initSceneVideos() {
  const videos = document.querySelectorAll("video.scene-video[data-src]");
  if (!videos.length) return;

  // Reduced motion: the stills stay, the files are never fetched.
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Two tiers: sharp for desktop, light for small screens / data saver.
  const small =
    window.matchMedia("(max-width: 820px)").matches ||
    (navigator.connection && navigator.connection.saveData);

  const loadObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const video = entry.target;
        if (!video.src) {
          video.src =
            small && video.dataset.srcSm ? video.dataset.srcSm : video.dataset.src;
          video.load();
        }
        loadObserver.unobserve(video);
      });
    },
    { rootMargin: "800px" }
  );

  // The alive zone extends past the viewport edges, so a video is
  // already playing before its chapter arrives and keeps playing
  // while the seam to the next chapter crosses the screen.
  const playObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const video = entry.target;
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      });
    },
    { rootMargin: "120px" }
  );

  videos.forEach((video) => {
    video.addEventListener(
      "canplay",
      () => video.classList.add("is-live"),
      { once: true }
    );
    loadObserver.observe(video);
    playObserver.observe(video);
  });
}

document.addEventListener("DOMContentLoaded", initSceneVideos);

function initHero() {
  initHeroVideo();

  const hero = document.getElementById("hero");
  if (!hero || typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;

  window.addEventListener("load", () => ScrollTrigger.refresh());

  const mm = gsap.matchMedia();

  // Scroll parallax: back layers drift least, front layers most. Lighter
  // on mobile; fully off when the user prefers reduced motion.
  mm.add(
    {
      isDesktop: "(min-width: 768px)",
      isMobile: "(max-width: 767px)",
      reduceMotion: "(prefers-reduced-motion: reduce)",
    },
    (context) => {
      const { isDesktop, reduceMotion } = context.conditions;
      if (reduceMotion) return;

      const depth = isDesktop ? 1 : 0.45;

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      tl.to(".hero-layer--video", { yPercent: 4 * depth }, 0)
        .to(".hero-layer--sky", { yPercent: 5 * depth }, 0)
        .to(".hero-layer--mountain", { yPercent: 9 * depth }, 0)
        .to(".hero-layer--town", { yPercent: 10 * depth }, 0)
        .to(".hero-layer--front", { yPercent: 12 * depth }, 0)
        .to(".hero-content", { yPercent: -6 * depth, autoAlpha: 0 }, 0)
        .to(".hero-scroll-chevron", { y: 6 }, 0);
    }
  );

  // Pointer control of the scene: tilt + per-layer drift, driven by the
  // mouse on desktop and by touch drags on mobile — same motion language,
  // two inputs. It animates x / rotation only, never the scroll
  // timeline's yPercent, so the two systems never fight.
  function buildPointerControl() {
    const scene = hero.querySelector(".hero-scene");
    if (!scene) return null;

    gsap.set(scene, { transformPerspective: 1200 });

    const rotateXTo = gsap.quickTo(scene, "rotationX", { duration: 0.7, ease: "power3" });
    const rotateYTo = gsap.quickTo(scene, "rotationY", { duration: 0.7, ease: "power3" });
    const drift = [
      { to: gsap.quickTo(".hero-layer--sky", "x", { duration: 0.9, ease: "power3" }), factor: -12 },
      { to: gsap.quickTo(".hero-layer--mountain", "x", { duration: 0.9, ease: "power3" }), factor: -22 },
      { to: gsap.quickTo(".hero-layer--town", "x", { duration: 0.9, ease: "power3" }), factor: -34 },
      { to: gsap.quickTo(".hero-layer--front", "x", { duration: 0.9, ease: "power3" }), factor: -44 },
    ];

    return {
      move(nx, ny) {
        rotateYTo(nx * 5);
        rotateXTo(-ny * 5);
        drift.forEach(({ to, factor }) => to(nx * factor));
      },
      reset() {
        rotateXTo(0);
        rotateYTo(0);
        drift.forEach(({ to }) => to(0));
      },
    };
  }

  // Mouse: tilt + drift + the cursor glow (halftone near the pointer).
  mm.add(
    {
      finePointer: "(hover: hover) and (pointer: fine)",
      reduceMotion: "(prefers-reduced-motion: reduce)",
    },
    (context) => {
      const { finePointer, reduceMotion } = context.conditions;
      if (!finePointer || reduceMotion) return;

      const control = buildPointerControl();
      const glow = hero.querySelector(".hero-glow");
      if (!control || !glow) return;

      const glowXTo = gsap.quickTo(glow, "--mx", { duration: 0.5, ease: "power3" });
      const glowYTo = gsap.quickTo(glow, "--my", { duration: 0.5, ease: "power3" });

      function onMove(e) {
        const rect = hero.getBoundingClientRect();
        control.move(
          (e.clientX - rect.left) / rect.width - 0.5,
          (e.clientY - rect.top) / rect.height - 0.5
        );
        glowXTo(e.clientX - rect.left);
        glowYTo(e.clientY - rect.top);
      }

      hero.addEventListener("mousemove", onMove);
      hero.addEventListener("mouseleave", control.reset);

      return () => {
        hero.removeEventListener("mousemove", onMove);
        hero.removeEventListener("mouseleave", control.reset);
      };
    }
  );

  // Touch: the same tilt + drift follows the visitor's drag instead.
  mm.add(
    {
      coarsePointer: "(hover: none) and (pointer: coarse)",
      reduceMotion: "(prefers-reduced-motion: reduce)",
    },
    (context) => {
      const { coarsePointer, reduceMotion } = context.conditions;
      if (!coarsePointer || reduceMotion) return;

      const control = buildPointerControl();
      if (!control) return;

      function onTouch(e) {
        const touch = e.touches[0];
        if (!touch) return;
        const rect = hero.getBoundingClientRect();
        control.move(
          (touch.clientX - rect.left) / rect.width - 0.5,
          (touch.clientY - rect.top) / rect.height - 0.5
        );
      }

      hero.addEventListener("touchmove", onTouch, { passive: true });
      hero.addEventListener("touchend", control.reset);

      return () => {
        hero.removeEventListener("touchmove", onTouch);
        hero.removeEventListener("touchend", control.reset);
      };
    }
  );
}

function revealHeroItems() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;

  const items = document.querySelectorAll(".hero-item");

  requestAnimationFrame(() => {
    items.forEach((item) => item.classList.add("visible"));
  });
}

/* === TIKET 06: EDUCATION === */
function initEducation() {
  const section = document.getElementById("education");
  if (!section || typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;

  const mm = gsap.matchMedia();

  mm.add(
    { reduceMotion: "(prefers-reduced-motion: reduce)" },
    (context) => {
      if (context.conditions.reduceMotion) return;

      // Slow drift on the library scene while the chapter scrolls past.
      // The picture is oversized in CSS, so ±3% never exposes an edge.
      gsap.fromTo(
        section.querySelector(".edu-scene"),
        { yPercent: -3 },
        {
          yPercent: 3,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );

      // Headline first, then the two panels rise in like manga frames.
      // GSAP owns this section's reveal now — the old .edu-reveal /
      // .anim-on-scroll classes are gone from the markup on purpose.
      gsap.from(section.querySelectorAll(".edu-head, .edu-panel"), {
        y: 36,
        autoAlpha: 0,
        duration: 0.7,
        ease: "power2.out",
        stagger: 0.15,
        scrollTrigger: {
          trigger: section,
          start: "top 72%",
          toggleActions: "play play none reverse",
        },
      });
    }
  );
}

/* === TIKET 04: SKILLS === */
document.addEventListener("DOMContentLoaded", initSkillsReveal);

function initSkillsReveal() {
  const section = document.getElementById("skills");
  if (!section) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;

  const targets = section.querySelectorAll(".skills-reveal");
  if (!targets.length) return;

  gsap.from(targets, {
    y: 28,
    autoAlpha: 0,
    duration: 0.7,
    ease: "power2.out",
    stagger: 0.12,
    scrollTrigger: {
      trigger: section,
      start: "top 75%",
      toggleActions: "play play none reverse",
    },
  });

  // Layered drift: the screentone backdrop floats one way while the
  // side column (Field Tools + Professional) rides slightly against
  // the Core panel, so the chapter has depth like the other scenes.
  // Lighter travel on mobile, same matchMedia pattern as About.
  const mm = gsap.matchMedia();
  mm.add(
    {
      isDesktop: "(min-width: 1024px)",
      isMobile: "(max-width: 1023px)",
    },
    (context) => {
      const depth = context.conditions.isDesktop ? 1 : 0.45;
      gsap.fromTo(
        section.querySelector(".skills-bg"),
        { yPercent: -5 * depth },
        {
          yPercent: 5 * depth,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );
      if (context.conditions.isDesktop) {
        gsap.fromTo(
          section.querySelector(".skills-col-side"),
          { y: 34 },
          {
            y: -14,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      }
    }
  );
}

/* === TIKET 03: ABOUT === */
function initAbout() {
  const section = document.getElementById("about");
  if (!section) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;

  // The road scene drifts slower than the page while the section passes.
  // Same matchMedia pattern as initHero: lighter travel on mobile.
  const sceneImg = section.querySelector(".about-scene-img");
  if (sceneImg) {
    const mm = gsap.matchMedia();
    mm.add(
      {
        isDesktop: "(min-width: 768px)",
        isMobile: "(max-width: 767px)",
      },
      (context) => {
        const depth = context.conditions.isDesktop ? 1 : 0.45;
        gsap.fromTo(
          sceneImg,
          { yPercent: -5 * depth },
          {
            yPercent: 5 * depth,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    );
  }

  // Each element gets its own trigger, so the chapter head and the three
  // panels reveal in reading order as they enter the viewport.
  // gsap.from keeps the content visible when GSAP is unavailable.
  section.querySelectorAll(".about-head, .about-panel").forEach((el) => {
    gsap.from(el, {
      y: 48,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
        toggleActions: "play play none reverse",
      },
    });
  });
}
/* === TIKET 05: EXPERIENCE === */
document.addEventListener("DOMContentLoaded", initExperienceJourney);

function initExperienceJourney() {
  const section = document.getElementById("experience");
  if (!section) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;

  gsap.registerPlugin(ScrollTrigger);

  // Chapter head rises in once.
  gsap.from(section.querySelector(".exp-head"), {
    opacity: 0,
    y: 24,
    duration: 0.7,
    ease: "power3.out",
    scrollTrigger: { trigger: section, start: "top 75%", toggleActions: "play play none reverse" },
  });

  // One builder for every panel entrance; only the travel distance and
  // the node pop differ between desktop (from the side of the road the
  // panel sits on) and mobile (rise only, no horizontal overflow).
  function buildPanelTimeline(panel, { x = 0, y = 24, withNode = false } = {}) {
    const stop = panel.closest(".exp-stop");
    const node = withNode && stop ? stop.querySelector(".exp-node") : null;
    const items = panel.querySelectorAll("li");

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: panel,
        start: "top 86%",
        toggleActions: "play play none reverse",
      },
    });
    tl.from(panel, { opacity: 0, x, y, duration: 0.7, ease: "power3.out" });
    if (node) {
      tl.from(node, { scale: 0, duration: 0.35, ease: "back.out(2.5)" }, "-=0.45");
    }
    if (items.length) {
      tl.from(
        items,
        { opacity: 0, x: 14, duration: 0.4, stagger: 0.07, ease: "power2.out" },
        "-=0.3"
      );
    }
  }

  const mm = gsap.matchMedia();
  section.querySelectorAll(".exp-panel").forEach((panel) => {
    const stop = panel.closest(".exp-stop");
    const fromRight = stop && stop.classList.contains("exp-stop--right");
    mm.add("(min-width: 768px) and (max-width: 1279px)", () =>
      buildPanelTimeline(panel, { x: fromRight ? 48 : -48, withNode: true })
    );
    mm.add("(max-width: 767px)", () => buildPanelTimeline(panel, { y: 28 }));
  });

  // The dashed route draws itself as the reader travels the chapter;
  // below the pin breakpoint it stays vertical (the pin owns desktop).
  const journey = section.querySelector(".exp-journey");
  const fill = section.querySelector(".exp-route-fill");
  if (journey && fill) {
    mm.add("(max-width: 1279px)", () => {
      const tween = gsap.fromTo(
        fill,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: journey,
            start: "top 70%",
            end: "bottom 55%",
            scrub: 0.4,
          },
        }
      );
      return () => {
        tween.scrollTrigger && tween.scrollTrigger.kill();
        tween.kill();
        gsap.set(fill, { clearProps: "transform" });
      };
    });
  }

  // Desktop pin panning: the section locks, the journey sweeps
  // sideways, and the backdrop drifts against the sweep.
  mm.add("(min-width: 1280px) and (pointer: fine)", () => {
    const track = section.querySelector(".exp-journey");
    if (!track) return;
    const stops = Array.from(section.querySelectorAll(".exp-stop"));
    const backdrop = section.querySelector(".exp-backdrop");
    section.classList.add("exp-pin");
    if (stops.length) stops[0].classList.add("is-active");

    const pinST = {
      trigger: section,
      start: "top top",
      end: () => "+=" + window.innerHeight * 3,
      scrub: 0.6,
    };

    const sweepDist = () => {
      const curX = gsap.getProperty(track, "x");
      const naturalLeft = track.getBoundingClientRect().left - curX;
      return Math.max(0, track.scrollWidth + naturalLeft - window.innerWidth + 40);
    };

    const sweep = gsap.to(track, {
      x: () => -sweepDist(),
      ease: "none",
      scrollTrigger: {
        ...pinST,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const idx = Math.min(
            stops.length - 1,
            Math.round(self.progress * (stops.length - 1))
          );
          stops.forEach((s, i) => s.classList.toggle("is-active", i === idx));
        },
      },
    });

    const tweens = [sweep];
    if (fill) {
      tweens.push(
        gsap.fromTo(
          fill,
          { scaleX: 0, scaleY: 1 },
          { scaleX: 1, ease: "none", scrollTrigger: { ...pinST } }
        )
      );
    }
    if (backdrop) {
      tweens.push(
        gsap.fromTo(
          backdrop,
          { x: () => window.innerWidth * 0.04 },
          { x: () => -window.innerWidth * 0.04, ease: "none", scrollTrigger: { ...pinST } }
        )
      );
    }

    return () => {
      tweens.forEach((t) => {
        t.scrollTrigger && t.scrollTrigger.kill();
        t.kill();
      });
      gsap.set([track, fill, backdrop], { clearProps: "transform" });
      stops.forEach((s) => s.classList.remove("is-active"));
      section.classList.remove("exp-pin");
    };
  });

  ScrollTrigger.refresh();
}

/* === FX: MANGA IMPACT (hand-built) === */
// One fixed canvas over the page draws every effect in white ink:
// impact bursts on button clicks, dust puffs at the caret while
// typing in the contact form, and a check burst when a message is
// delivered. The rAF loop only runs while particles are alive.
function initImpactFx() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText =
    "position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:200";
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  function sizeCanvas() {
    canvas.width = Math.round(window.innerWidth * dpr);
    canvas.height = Math.round(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  sizeCanvas();
  window.addEventListener("resize", sizeCanvas);

  const particles = [];
  let running = false;

  function loop() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    const now = performance.now();
    for (let i = particles.length - 1; i >= 0; i -= 1) {
      const p = particles[i];
      const t = (now - p.born) / p.life;
      if (t >= 1) {
        particles.splice(i, 1);
        continue;
      }
      p.draw(ctx, p, t);
    }
    if (particles.length) {
      requestAnimationFrame(loop);
    } else {
      running = false;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  function spawn(p) {
    p.born = performance.now();
    particles.push(p);
    if (!running) {
      running = true;
      requestAnimationFrame(loop);
    }
  }

  const INK = "255, 255, 255";

  // All particle coordinates are PAGE coordinates. Every draw call
  // converts to screen space with the current scroll offset, so an
  // effect stays glued to the element that spawned it while the
  // page scrolls (a fixed canvas alone would drag effects across
  // sections during a smooth scroll).
  function spike(x, y, angle, len, width, life) {
    spawn({
      life,
      draw(c, p, t) {
        const sx = x - window.scrollX;
        const sy = y - window.scrollY;
        const l = len * (1 - Math.pow(1 - t, 3));
        const a = (1 - t) * 0.9;
        c.strokeStyle = `rgba(${INK}, ${a})`;
        c.lineWidth = width * (1 - t * 0.6);
        c.lineCap = "round";
        c.beginPath();
        c.moveTo(sx + Math.cos(angle) * 6, sy + Math.sin(angle) * 6);
        c.lineTo(sx + Math.cos(angle) * l, sy + Math.sin(angle) * l);
        c.stroke();
      },
    });
  }

  function puff(x, y, r, driftX, driftY, life, filled) {
    spawn({
      life,
      draw(c, p, t) {
        const cx = x - window.scrollX + driftX * t;
        const cy = y - window.scrollY + driftY * t - 14 * t;
        const cr = r * (0.5 + t * 0.9);
        c.beginPath();
        // Three overlapping lobes read as one ink cloud.
        c.arc(cx, cy, cr, 0, Math.PI * 2);
        c.arc(cx - cr * 0.7, cy + cr * 0.25, cr * 0.62, 0, Math.PI * 2);
        c.arc(cx + cr * 0.7, cy + cr * 0.2, cr * 0.58, 0, Math.PI * 2);
        if (filled) {
          c.fillStyle = `rgba(${INK}, ${0.85 * (1 - t)})`;
          c.fill();
        } else {
          c.strokeStyle = `rgba(${INK}, ${0.7 * (1 - t)})`;
          c.lineWidth = 1.6;
          c.stroke();
        }
      },
    });
  }

  function ring(x, y, maxR, life) {
    spawn({
      life,
      draw(c, p, t) {
        c.beginPath();
        c.ellipse(x - window.scrollX, y - window.scrollY - 6 * t, maxR * t + 4, (maxR * t + 4) * 0.42, 0, 0, Math.PI * 2);
        c.strokeStyle = `rgba(${INK}, ${0.55 * (1 - t)})`;
        c.lineWidth = 1.8 * (1 - t) + 0.4;
        c.stroke();
      },
    });
  }

  function sfxText(x, y, text, size, life) {
    spawn({
      life,
      draw(c, p, t) {
        const pop = t < 0.25 ? 0.5 + (t / 0.25) * 0.62 : 1.12 - (t - 0.25) * 0.16;
        c.save();
        c.translate(x - window.scrollX, y - window.scrollY);
        c.rotate(-0.06);
        c.scale(pop, pop);
        c.font = `${size}px Anton, sans-serif`;
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.globalAlpha = t > 0.7 ? 1 - (t - 0.7) / 0.3 : 1;
        c.lineWidth = size / 6;
        c.strokeStyle = "rgba(0, 0, 0, 0.9)";
        c.strokeText(text, 0, 0);
        c.fillStyle = `rgba(${INK}, 1)`;
        c.fillText(text, 0, 0);
        c.restore();
        c.globalAlpha = 1;
      },
    });
  }

  function burst(x, y, quiet) {
    const spikes = quiet ? 5 : 11;
    for (let i = 0; i < spikes; i += 1) {
      const angle = (i / spikes) * Math.PI * 2 + Math.random() * 0.35;
      spike(x, y, angle, (quiet ? 34 : 62) + Math.random() * 26, quiet ? 2 : 3, 420 + Math.random() * 160);
    }
    if (!quiet) {
      puff(x - 30, y + 8, 13, -16, 4, 750, true);
      puff(x + 32, y + 10, 11, 18, 4, 800, true);
      puff(x, y + 16, 9, 2, 6, 700, true);
      ring(x, y, 44, 850);
      ring(x, y, 30, 700);
      sfxText(x, y - 54, "ドン!", 34, 900);
    } else {
      puff(x + 20, y + 8, 8, 12, 2, 600, true);
    }
  }

  // Button bursts: fire on pointerdown (not click) so a fingertip
  // gets the burst the instant it lands, exactly like a mouse press.
  // Anchors keep their native navigation (Lenis smooth scroll).
  document.querySelectorAll("[data-fx]").forEach((el) => {
    el.addEventListener("pointerdown", () => {
      const r = el.getBoundingClientRect();
      burst(
        r.left + r.width / 2 + window.scrollX,
        r.top + r.height / 2 + window.scrollY,
        el.dataset.fx !== "burst"
      );
    });
  });

  // Success check over the submit button, called by the form handler.
  window.__fxCheck = (el) => {
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2 + window.scrollX;
    const cy = r.top + r.height / 2 + window.scrollY;
    burst(cx, cy, true);
    spawn({
      life: 1100,
      draw(c, p, t) {
        const seg = t < 0.5 ? t / 0.5 : 1;
        const seg2 = t < 0.5 ? 0 : (t - 0.5) / 0.5;
        c.strokeStyle = `rgba(${INK}, ${t > 0.8 ? 1 - (t - 0.8) / 0.2 : 1})`;
        c.lineWidth = 4;
        c.lineCap = "round";
        c.lineJoin = "round";
        const sx = cx - window.scrollX;
        const sy = cy - window.scrollY;
        c.beginPath();
        c.moveTo(sx - 16, sy);
        c.lineTo(sx - 16 + 10 * seg, sy + 10 * seg);
        if (seg2 > 0) c.lineTo(sx - 6 + 22 * seg2, sy + 10 - 24 * seg2);
        c.stroke();
      },
    });
  };

  // Typing dust: a mirror element measures the caret's x offset, then
  // a few dust puffs rise from the caret at the field's baseline.
  const mirror = document.createElement("div");
  mirror.style.cssText =
    "position:absolute;visibility:hidden;white-space:pre;overflow:hidden;top:0;left:-9999px";
  document.body.appendChild(mirror);

  function caretPoint(field) {
    const style = window.getComputedStyle(field);
    ["fontFamily", "fontSize", "fontWeight", "letterSpacing", "paddingLeft"].forEach(
      (prop) => {
        mirror.style[prop] = style[prop];
      }
    );
    const pos = field.selectionStart || 0;
    mirror.textContent = field.value.substring(0, pos);
    const rect = field.getBoundingClientRect();
    const x = rect.left + mirror.getBoundingClientRect().width;
    return {
      x: Math.min(x, rect.right - 6) + window.scrollX,
      y: rect.bottom - 7 + window.scrollY,
    };
  }

  document.querySelectorAll("#contact-form .form-input").forEach((field) => {
    field.addEventListener("input", () => {
      if (field.tagName === "TEXTAREA") {
        const rect = field.getBoundingClientRect();
        puff(
          rect.left + 24 + Math.random() * 30 + window.scrollX,
          rect.bottom - 8 + window.scrollY,
          6, -4, -2, 550, false
        );
        return;
      }
      const pt = caretPoint(field);
      puff(pt.x, pt.y, 5.5, -5, -2, 520, false);
      puff(pt.x + 3, pt.y + 1, 3.5, 5, -1, 430, false);
      if (Math.random() > 0.6) spike(pt.x, pt.y, -Math.PI / 2 + (Math.random() - 0.5), 12, 1.4, 300);
    });
    field.addEventListener("focus", () => {
      const rect = field.getBoundingClientRect();
      spike(rect.left + 8 + window.scrollX, rect.top + 6 + window.scrollY, -0.7, 15, 2, 380);
      spike(rect.left + 16 + window.scrollX, rect.top + 2 + window.scrollY, -0.2, 12, 1.6, 340);
    });
  });
}

/* === NAV BRUSH: TOUCH === */
// The brush sweep is a :hover effect, and touchscreens have no
// hover: a tap plays the sweep via a short-lived class instead,
// just before the link's own navigation takes over.
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("pointerdown", () => {
      link.classList.add("brush-play");
      window.setTimeout(() => link.classList.remove("brush-play"), 650);
    });
  });
});

/* === CARD TOUCH === */
// Cards get their lift from :hover on desktop; on touch devices a
// tap adds .card-touch for a beat so the same shadow-grow state
// plays under the finger before any tap action follows.
document.addEventListener("DOMContentLoaded", () => {
  document
    .querySelectorAll(".about-panel, .skill-panel, .exp-panel, .edu-panel, .contact-card")
    .forEach((card) => {
      card.addEventListener("pointerdown", () => {
        card.classList.add("card-touch");
        window.setTimeout(() => card.classList.remove("card-touch"), 600);
      });
    });
});

/* === MANGA FOUNDATIONS === */
// Two print-language layers: focus lines breathing in behind every
// chapter title, and an inked trace that draws each manga panel's
// frame as the panel arrives (and undraws when it leaves, like the
// other bidirectional reveals).
function initMangaFoundations() {
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  gsap.utils.toArray(".chapter-focus").forEach((el) => {
    gsap.fromTo(
      el,
      { opacity: 0, scale: 0.9 },
      {
        opacity: 1,
        scale: 1,
        duration: 1.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el.closest(".chapter-head"),
          start: "top 78%",
          toggleActions: "play play none reverse",
        },
      }
    );
  });

  document.querySelectorAll(".manga-panel, .contact-card").forEach((panel) => {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "panel-frame");
    svg.setAttribute("viewBox", "0 0 100 100");
    svg.setAttribute("preserveAspectRatio", "none");
    svg.setAttribute("aria-hidden", "true");
    const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    rect.setAttribute("x", "0.8");
    rect.setAttribute("y", "0.8");
    rect.setAttribute("width", "98.4");
    rect.setAttribute("height", "98.4");
    rect.setAttribute("pathLength", "1");
    svg.appendChild(rect);
    const inner = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    inner.setAttribute("class", "frame-inner");
    inner.setAttribute("x", "3.2");
    inner.setAttribute("y", "3.2");
    inner.setAttribute("width", "93.6");
    inner.setAttribute("height", "93.6");
    inner.setAttribute("pathLength", "1");
    svg.appendChild(inner);
    const rays = document.createElementNS("http://www.w3.org/2000/svg", "g");
    rays.setAttribute("class", "frame-rays");
    [[-34, -4], [-28, -14], [-18, -24], [-6, -30], [6, -28], [16, -20]].forEach(([rx, ry]) => {
      const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      line.setAttribute("x1", "1");
      line.setAttribute("y1", "1");
      line.setAttribute("x2", rx);
      line.setAttribute("y2", ry);
      rays.appendChild(line);
    });
    svg.appendChild(rays);
    panel.appendChild(svg);

    const frameST = {
      trigger: panel,
      start: "top 84%",
      toggleActions: "play play none reverse",
    };
    gsap.to(rect, {
      strokeDashoffset: 0,
      duration: 1,
      ease: "power2.inOut",
      scrollTrigger: frameST,
    });
    gsap.to(inner, {
      strokeDashoffset: 0,
      duration: 1,
      delay: 0.15,
      ease: "power2.inOut",
      scrollTrigger: frameST,
    });
  });
}
