"use strict";

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ---------- Profile image fallback ---------- */
const img = $(".avatar img");
const noImg = () => {
  img.parentElement.classList.add("no-img");
  img.remove();
};
if (img.complete && img.naturalWidth === 0) noImg();
else img.addEventListener("error", noImg);

/* ---------- Theme (dark / light) ---------- */
const root = document.documentElement;
try {
  const saved = localStorage.getItem("theme");
  if (saved) root.dataset.theme = saved;
} catch (e) {}
$("#theme").addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch (e) {}
});

/* ---------- Mobile menu ---------- */
const menu = $("#menu");
const burger = $("#burger");
burger.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
$$("a", menu).forEach((a) =>
  a.addEventListener("click", () => {
    menu.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  }),
);

/* ---------- Typing animation ---------- */
const titles = [
  "Software Engineer",
  "Frontend Developer",
  "JavaScript Developer",
];
const typed = $("#typed");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
let t = 0,
  c = 0,
  deleting = false;

function type() {
  const word = titles[t];
  typed.textContent = word.slice(0, c);
  if (!deleting && c === word.length) {
    deleting = true;
    return setTimeout(type, 1600);
  }
  if (deleting && c === 0) {
    deleting = false;
    t = (t + 1) % titles.length;
  }
  c += deleting ? -1 : 1;
  setTimeout(type, deleting ? 40 : 80);
}
if (reduce) typed.textContent = titles[0];
else type();

/* ---------- Sticky nav style, back-to-top, active link ---------- */
const nav = $("#nav");
const topBtn = $("#top");
window.addEventListener(
  "scroll",
  () => {
    nav.classList.toggle("scrolled", scrollY > 10);
    topBtn.classList.toggle("show", scrollY > 600);
  },
  { passive: true },
);
topBtn.addEventListener("click", () =>
  scrollTo({ top: 0, behavior: "smooth" }),
);

const links = $$(".menu a");
const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        links.forEach((a) =>
          a.classList.toggle(
            "active",
            a.getAttribute("href") === "#" + en.target.id,
          ),
        );
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" },
);
$$("main section[id]").forEach((s) => spy.observe(s));

/* ---------- Project filter ---------- */
const filters = $$(".filter");
const cards = $$(".card");
filters.forEach((btn) =>
  btn.addEventListener("click", () => {
    filters.forEach((b) => b.classList.toggle("active", b === btn));
    const f = btn.dataset.f;
    cards.forEach((card) => {
      const match = f === "all" || card.dataset.tags.split(" ").includes(f);
      card.classList.toggle("hide", !match);
    });
  }),
);

/* ---------- Contact form validation ---------- */
const form = $("#form");
const status = $("#status");
const rules = {
  name: (v) =>
    v.trim().length < 2 ? "Enter your name (at least 2 characters)." : "",
  email: (v) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Enter a valid email address.",
  subject: (v) =>
    v.trim().length < 3 ? "Enter a subject (at least 3 characters)." : "",
  message: (v) =>
    v.trim().length < 10 ? "Write a message (at least 10 characters)." : "",
};

function check(field) {
  const msg = rules[field.name](field.value);
  const label = field.closest("label");
  label.classList.toggle("err", !!msg);
  $("em", label).textContent = msg;
  return !msg;
}

$$("input, textarea", form).forEach((f) =>
  f.addEventListener("blur", () => check(f)),
);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const ok = $$("input, textarea", form).map(check).every(Boolean);
  if (!ok) {
    status.textContent = "";
    return;
  }
  // No backend yet: open the visitor's mail app with the message prefilled.
  // Replace with a service such as Formspree or EmailJS later.
  const d = new FormData(form);
  const body = `${d.get("message")}\n\nFrom: ${d.get("name")} (${d.get("email")})`;
  location.href = `mailto:you@example.com?subject=${encodeURIComponent(d.get("subject"))}&body=${encodeURIComponent(body)}`;
  status.textContent = "Opening your email app to send the message.";
  form.reset();
});
