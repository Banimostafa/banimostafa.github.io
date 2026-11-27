/* ============================================================
   Mohammad Banimostafa — CV Website scripts
   Theme toggle, navigation, typing effects, reveal animations
   ============================================================ */

(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Theme toggle ---------- */
  var root = document.documentElement;
  var themeToggle = document.getElementById("themeToggle");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    try { localStorage.setItem("mb-theme", theme); } catch (e) { /* storage unavailable */ }
  }

  (function initTheme() {
    var saved = null;
    try { saved = localStorage.getItem("mb-theme"); } catch (e) { /* storage unavailable */ }
    if (saved === "light" || saved === "dark") {
      root.setAttribute("data-theme", saved);
    } else {
      root.setAttribute("data-theme", "dark"); // dark tech by default
    }
  })();

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      applyTheme(next);
    });
  }

  /* ---------- Mobile navigation ---------- */
  var hamburger = document.getElementById("hamburger");
  var navLinks = document.getElementById("navLinks");

  function closeMenu() {
    if (!navLinks || !hamburger) return;
    navLinks.classList.remove("open");
    hamburger.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
  }

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", function () {
      var isOpen = navLinks.classList.toggle("open");
      hamburger.classList.toggle("open", isOpen);
      hamburger.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", function (e) {
      if (navLinks.classList.contains("open") &&
          !navLinks.contains(e.target) &&
          !hamburger.contains(e.target)) {
        closeMenu();
      }
    });
  }

  /* ---------- Active nav link on scroll ---------- */
  var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
  var navAnchors = Array.prototype.slice.call(document.querySelectorAll(".nav-link"));

  function setActiveSection(id) {
    navAnchors.forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("href") === "#" + id);
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    var currentSection = sections[0].id;
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) currentSection = entry.target.id;
      });
      setActiveSection(currentSection);
    }, { rootMargin: "-40% 0px -55% 0px", threshold: 0 });

    sections.forEach(function (s) { sectionObserver.observe(s); });
  }

  /* ---------- Scroll progress bar + back to top ---------- */
  var progressBar = document.getElementById("progressBar");
  var backToTop = document.getElementById("backToTop");

  function onScroll() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - doc.clientHeight;
    var progress = max > 0 ? (doc.scrollTop || document.body.scrollTop) / max : 0;
    if (progressBar) progressBar.style.width = (progress * 100).toFixed(2) + "%";

    if (backToTop) backToTop.classList.toggle("show", (doc.scrollTop || document.body.scrollTop) > 600);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }

  /* ---------- Reveal animations ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  } else {
    var staggerIndex = 0;
    var lastBatch = 0;
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        // Stagger elements that become visible in the same batch
        if (lastBatch !== entries.length) staggerIndex = 0;
        lastBatch = entries.length;
        el.style.setProperty("--d", (staggerIndex * 0.08).toFixed(2) + "s");
        staggerIndex++;
        el.classList.add("visible");
        observer.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------- Skill bars ---------- */
  var skillBars = Array.prototype.slice.call(document.querySelectorAll(".skill-bar"));

  function fillBars() {
    skillBars.forEach(function (bar) {
      var level = parseInt(bar.getAttribute("data-level") || "0", 10);
      var fill = bar.querySelector(".skill-fill");
      if (fill) fill.style.width = Math.min(Math.max(level, 0), 100) + "%";
    });
  }

  if (!("IntersectionObserver" in window) || prefersReducedMotion) {
    fillBars();
  } else {
    var barsObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          fillBars();
          observer.disconnect();
        }
      });
    }, { threshold: 0.2 });
    var barsWrap = document.querySelector(".skill-bars");
    if (barsWrap) barsObserver.observe(barsWrap);
  }

  /* ---------- Stat counters ---------- */
  var statNumbers = Array.prototype.slice.call(document.querySelectorAll(".stat-number"));

  function animateCount(el) {
    var target = parseInt(el.getAttribute("data-count") || "0", 10);
    var suffix = el.getAttribute("data-suffix") || "";
    if (prefersReducedMotion) {
      el.textContent = target + suffix;
      return;
    }
    var duration = 1400;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) window.requestAnimationFrame(step);
    }
    window.requestAnimationFrame(step);
  }

  if ("IntersectionObserver" in window) {
    var statsObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    statNumbers.forEach(function (el) { statsObserver.observe(el); });
  } else {
    statNumbers.forEach(animateCount);
  }

  /* ---------- Hero role typing ---------- */
  var typedEl = document.getElementById("typedRole");
  var roles = [
    "Senior System & Network Administrator",
    "Microsoft Infrastructure Expert",
    "VMware & Virtualization Specialist",
    "Cloud & DevOps Enthusiast",
    "Lifelong Learner"
  ];

  function typeLoop() {
    if (!typedEl) return;
    if (prefersReducedMotion) {
      typedEl.textContent = roles[0];
      return;
    }
    var roleIndex = 0;
    var charIndex = 0;
    var deleting = false;

    function tick() {
      var current = roles[roleIndex];
      if (!deleting) {
        charIndex++;
        typedEl.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          deleting = true;
          window.setTimeout(tick, 2000);
          return;
        }
        window.setTimeout(tick, 55);
      } else {
        charIndex--;
        typedEl.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          window.setTimeout(tick, 350);
          return;
        }
        window.setTimeout(tick, 28);
      }
    }
    tick();
  }

  typeLoop();

  /* ---------- Terminal animation ---------- */
  var terminalBody = document.getElementById("terminalBody");

  var terminalLines = [
    { prompt: true,  text: "whoami", cls: "t-cmd" },
    { prompt: false, text: "Mohammad Banimostafa \u2014 Senior System & Network Administrator", cls: "t-out" },
    { prompt: true,  text: "uptime", cls: "t-cmd" },
    { prompt: false, text: "17+ years architecting enterprise IT infrastructure", cls: "t-out" },
    { prompt: true,  text: "ls ./expertise", cls: "t-cmd" },
    { prompt: false, text: "microsoft/  vmware/  linux/  cloud/  devops/  security/", cls: "t-hi" },
    { prompt: true,  text: "cat certifications.txt", cls: "t-cmd" },
    { prompt: false, text: "MCSE x2 \u00b7 Azure Administrator \u00b7 GCP x6 \u00b7 AWS \u00b7 LPIC-III", cls: "t-out" },
    { prompt: true,  text: "./status.sh", cls: "t-cmd" },
    { prompt: false, text: "Open to new opportunities", cls: "t-out" }
  ];

  function runTerminal() {
    if (!terminalBody) return;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      renderTerminalStatic();
      return;
    }

    var played = false;
    var termObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !played) {
          played = true;
          typeTerminal();
          observer.disconnect();
        }
      });
    }, { threshold: 0.3 });

    termObserver.observe(terminalBody);
  }

  function makePromptEl() {
    var p = document.createElement("span");
    p.className = "t-prompt";
    p.textContent = "$ ";
    return p;
  }

  function typeTerminal() {
    var lineIndex = 0;

    function nextLine() {
      if (lineIndex >= terminalLines.length) return;
      var spec = terminalLines[lineIndex];
      lineIndex++;

      var lineEl = document.createElement("div");
      lineEl.className = "t-line " + spec.cls;

      if (spec.prompt) {
        lineEl.appendChild(makePromptEl());
        terminalBody.appendChild(lineEl);
        var cmdEl = document.createElement("span");
        cmdEl.className = "t-cmd";
        lineEl.appendChild(cmdEl);
        typeText(cmdEl, spec.text, 38, function () {
          window.setTimeout(nextLine, 220);
        });
      } else {
        terminalBody.appendChild(lineEl);
        typeText(lineEl, spec.text, 16, function () {
          window.setTimeout(nextLine, 90);
        });
      }
    }

    function typeText(el, text, speed, done) {
      if (prefersReducedMotion) { el.textContent = text; done(); return; }
      var i = 0;
      (function step() {
        el.textContent = text.slice(0, ++i);
        if (i < text.length) {
          window.setTimeout(step, speed);
        } else {
          done();
        }
      })();
    }

    nextLine();

    // Blinking cursor on the final prompt
    window.setTimeout(function () {
      var cursorLine = document.createElement("div");
      cursorLine.className = "t-line";
      cursorLine.appendChild(makePromptEl());
      var cursor = document.createElement("span");
      cursor.className = "t-cursor";
      cursorLine.appendChild(cursor);
      terminalBody.appendChild(cursorLine);
    }, terminalLines.length * 900);
  }

  function renderTerminalStatic() {
    if (!terminalBody) return;
    terminalBody.innerHTML = "";
    terminalLines.forEach(function (spec) {
      var lineEl = document.createElement("div");
      lineEl.className = "t-line " + spec.cls;
      if (spec.prompt) {
        lineEl.appendChild(makePromptEl());
        var cmdEl = document.createElement("span");
        cmdEl.className = "t-cmd";
        cmdEl.textContent = spec.text;
        lineEl.appendChild(cmdEl);
      } else {
        lineEl.textContent = spec.text;
      }
      terminalBody.appendChild(lineEl);
    });
    var cursorLine = document.createElement("div");
    cursorLine.className = "t-line";
    cursorLine.appendChild(makePromptEl());
    var cursor = document.createElement("span");
    cursor.className = "t-cursor";
    cursorLine.appendChild(cursor);
    terminalBody.appendChild(cursorLine);
  }

  runTerminal();

  /* ---------- Contact form (mailto, GitHub Pages friendly) ---------- */
  var form = document.getElementById("contactForm");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = (document.getElementById("cfName") || {}).value || "";
      var email = (document.getElementById("cfEmail") || {}).value || "";
      var subject = (document.getElementById("cfSubject") || {}).value || "";
      var message = (document.getElementById("cfMessage") || {}).value || "";

      var mailSubject = encodeURIComponent("[Website] " + subject);
      var mailBody = encodeURIComponent(
        "Name: " + name + "\n" +
        "Email: " + email + "\n\n" +
        message + "\n"
      );

      window.location.href =
        "mailto:Mohammad.Banimostafa@gmail.com?subject=" + mailSubject + "&body=" + mailBody;
    });
  }

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
