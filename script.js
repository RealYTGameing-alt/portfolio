// ---------- Typing effect ----------
const roles = ["Web Developer", "React Builder", "Game Maker", "Lifelong Learner"];
const typingEl = document.getElementById("typing");
let roleIndex = 0, charIndex = 0, deleting = false;

function type() {
  const word = roles[roleIndex];
  typingEl.textContent = word.slice(0, charIndex);

  if (!deleting && charIndex < word.length) {
    charIndex++;
  } else if (!deleting) {
    deleting = true;
    return setTimeout(type, 1400);
  } else if (charIndex > 0) {
    charIndex--;
  } else {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
  }
  setTimeout(type, deleting ? 40 : 90);
}
type();

// ---------- Cursor glow (mouse devices only) ----------
const glow = document.getElementById("glow");
if (window.matchMedia("(hover: hover)").matches) {
  document.addEventListener("mousemove", e => {
    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";
  });
}

// ---------- Counters ----------
function countUp(el) {
  const target = Number(el.dataset.count);
  const suffix = el.dataset.suffix || "";
  const start = performance.now();
  const duration = 1400;

  function step(now) {
    const p = Math.min((now - start) / duration, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

// ---------- Reveal on scroll, skill bars, counters ----------
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    el.classList.add("show");
    el.querySelectorAll(".fill").forEach(f => { f.style.width = f.dataset.w + "%"; });
    el.querySelectorAll("[data-count]").forEach(countUp);
    observer.unobserve(el);
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 90 + "ms";
  observer.observe(el);
});

// ---------- Project filter ----------
document.querySelectorAll(".filters button").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filters button").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.f;
    document.querySelectorAll(".project").forEach(p => {
      p.classList.toggle("hide", filter !== "all" && p.dataset.cat !== filter);
    });
  });
});

// ---------- 3D tilt on cards (mouse devices only) ----------
if (window.matchMedia("(hover: hover)").matches) {
  document.querySelectorAll(".project").forEach(card => {
    card.addEventListener("mousemove", e => {
      const b = card.getBoundingClientRect();
      const x = (e.clientX - b.left) / b.width - 0.5;
      const y = (e.clientY - b.top) / b.height - 0.5;
      card.style.transform = `perspective(700px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", () => { card.style.transform = ""; });
  });
}

// ---------- Theme toggle (remembered in the browser) ----------
const root = document.documentElement;
const themeBtn = document.getElementById("theme");

function setTheme(theme) {
  root.dataset.theme = theme;
  themeBtn.textContent = theme === "light" ? "☀️" : "🌙";
  try { localStorage.setItem("theme", theme); } catch (e) {}
}

let saved = "dark";
try { saved = localStorage.getItem("theme") || "dark"; } catch (e) {}
setTheme(saved);

themeBtn.addEventListener("click", () => {
  setTheme(root.dataset.theme === "light" ? "dark" : "light");
});