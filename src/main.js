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
  initNavScratch();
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

  // The loop file is produced later by the user (Google Flow). Only wire
  // it up when it actually exists, so the poster shows without errors.
  fetch("./assets/video/hero-loop.webm", { method: "HEAD" })
    .then((res) => {
      if (!res.ok) return;
      video.src = "./assets/video/hero-loop.webm";
      video.addEventListener(
        "canplay",
        () => {
          hero.classList.add("has-video");
          video.play().catch(() => {});
        },
        { once: true }
      );
      video.load();
    })
    .catch(() => {});
}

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
        .to(".hero-layer--town", { yPercent: 14 * depth }, 0)
        .to(".hero-layer--front", { yPercent: 18 * depth }, 0)
        .to(".hero-character", { yPercent: 20 * depth }, 0)
        .to(".hero-content", { yPercent: -10 * depth, autoAlpha: 0 }, 0)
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
      { to: gsap.quickTo(".hero-character", "x", { duration: 0.9, ease: "power3" }), factor: 20 },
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
          once: true,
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
      once: true,
    },
  });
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
        once: true,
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
    scrollTrigger: { trigger: section, start: "top 75%" },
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
        toggleActions: "play none none reverse",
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
    mm.add("(min-width: 768px)", () =>
      buildPanelTimeline(panel, { x: fromRight ? 48 : -48, withNode: true })
    );
    mm.add("(max-width: 767px)", () => buildPanelTimeline(panel, { y: 28 }));
  });

  // The dashed route draws itself as the reader travels the chapter.
  const journey = section.querySelector(".exp-journey");
  const fill = section.querySelector(".exp-route-fill");
  if (journey && fill) {
    gsap.fromTo(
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
  }

  ScrollTrigger.refresh();
}

/* === NAVBAR: PEN-SCRATCH === */
// Moving the cursor across the navbar scratches rough ink strokes
// along its path, like a pen dragged over the bar. Strokes fade out
// on their own via a destination-out loop that only runs while ink
// is on the canvas.
function initNavScratch() {
  const header = document.getElementById("navbar");
  const canvas = document.getElementById("nav-scratch");
  if (!header || !canvas) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  function sizeCanvas() {
    const w = header.clientWidth;
    const h = header.clientHeight;
    // Preserve existing ink across resizes by copying through a snapshot.
    const snapshot = document.createElement("canvas");
    snapshot.width = canvas.width;
    snapshot.height = canvas.height;
    snapshot.getContext("2d").drawImage(canvas, 0, 0);
    canvas.width = Math.max(1, Math.round(w * dpr));
    canvas.height = Math.max(1, Math.round(h * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.drawImage(snapshot, 0, 0, w, h);
  }
  sizeCanvas();
  new ResizeObserver(sizeCanvas).observe(header);

  let last = null;
  let fading = false;

  function fadeLoop() {
    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = "rgba(0, 0, 0, 0.055)";
    ctx.fillRect(0, 0, header.clientWidth, header.clientHeight);
    ctx.restore();
    // Stop once the ink is visually gone (a few dozen frames after
    // the last stroke); a new stroke restarts the loop.
    fadeFrames += 1;
    if (fadeFrames < 90) {
      requestAnimationFrame(fadeLoop);
    } else {
      ctx.clearRect(0, 0, header.clientWidth, header.clientHeight);
      fading = false;
    }
  }

  let fadeFrames = 0;

  function startFade() {
    fadeFrames = 0;
    if (!fading) {
      fading = true;
      requestAnimationFrame(fadeLoop);
    }
  }

  function scratch(x, y) {
    if (last) {
      const dx = x - last.x;
      const dy = y - last.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 1.5) {
        // Three jittered passes make one scratch: a core line plus two
        // offset hair lines, the way a dry pen skips across paper.
        for (let i = 0; i < 3; i += 1) {
          const jx = (Math.random() - 0.5) * 3.2;
          const jy = (Math.random() - 0.5) * 3.2;
          ctx.beginPath();
          ctx.moveTo(last.x + jx, last.y + jy);
          ctx.lineTo(x + jx * 0.4, y + jy * 0.4);
          ctx.strokeStyle = `rgba(255, 255, 255, ${0.28 + Math.random() * 0.4})`;
          ctx.lineWidth = i === 0 ? 1.6 + Math.random() * 1.1 : 0.7 + Math.random() * 0.6;
          ctx.lineCap = "round";
          ctx.stroke();
        }
        // Fast strokes throw the odd ink speck.
        if (dist > 26 && Math.random() > 0.55) {
          ctx.beginPath();
          ctx.arc(x + (Math.random() - 0.5) * 14, y + (Math.random() - 0.5) * 10, 0.6 + Math.random() * 1.1, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
          ctx.fill();
        }
        startFade();
      }
    }
    last = { x, y };
  }

  header.addEventListener("pointermove", (event) => {
    const rect = canvas.getBoundingClientRect();
    scratch(event.clientX - rect.left, event.clientY - rect.top);
  });
  header.addEventListener("pointerleave", () => {
    last = null;
  });
}
