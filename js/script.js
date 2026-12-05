/* ---------- Typing effect ---------- */
(function () {
  var el = document.getElementById("typed");
  if (!el) return;
  var roles = ["Web Developer.", "Frontend Developer.", "React.js Developer.", "PHP & MySQL Developer.", "Java Full Stack Developer."];
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) { el.textContent = roles[0]; return; }

  var r = 0, c = 0, deleting = false;
  function tick() {
    var word = roles[r];
    el.textContent = word.slice(0, c);
    if (!deleting && c < word.length) { c++; setTimeout(tick, 90); }
    else if (!deleting) { deleting = true; setTimeout(tick, 1400); }
    else if (c > 0) { c--; setTimeout(tick, 45); }
    else { deleting = false; r = (r + 1) % roles.length; setTimeout(tick, 350); }
  }
  tick();
})();

/* ---------- Theme toggle (remembers choice) ---------- */
(function () {
  var root = document.documentElement;
  var btn = document.getElementById("themeToggle");
  var saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  root.setAttribute("data-theme", saved || (prefersDark ? "dark" : "light"));

  btn.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });
})();

/* ---------- Mobile menu ---------- */
(function () {
  var btn = document.getElementById("menuBtn");
  var links = document.getElementById("navLinks");
  function close() { links.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); }
  btn.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
  });
  links.addEventListener("click", function (e) { if (e.target.tagName === "A") close(); });
})();

/* ---------- Reveal on scroll + active nav link ---------- */
(function () {
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("visible"); });
  }

  var navLinks = document.querySelectorAll(".nav-links a[href^='#']");
  var sections = Array.prototype.map.call(navLinks, function (a) {
    return document.querySelector(a.getAttribute("href"));
  });
  function onScroll() {
    var y = window.scrollY + 120, current = -1;
    sections.forEach(function (s, i) { if (s && s.offsetTop <= y) current = i; });
    navLinks.forEach(function (a, i) { a.classList.toggle("active", i === current && !a.classList.contains("nav-cta")); });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();

/* ---------- Footer year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
