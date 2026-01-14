/* =========================
   Helpers
========================= */
function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

/* =========================
   MENU overlay
========================= */
const toggleBtn = document.querySelector(".nav__toggle");
const menu = document.querySelector(".menu");

function setMenu(open) {
  document.body.classList.toggle("menu-open", open);
  toggleBtn?.setAttribute("aria-expanded", open ? "true" : "false");
  menu?.setAttribute("aria-hidden", open ? "false" : "true");
}

toggleBtn?.addEventListener("click", () => {
  const isOpen = document.body.classList.contains("menu-open");
  setMenu(!isOpen);
});

menu?.addEventListener("click", (e) => {
  if (e.target === menu) setMenu(false);
});

document.querySelectorAll("[data-close]").forEach((a) => {
  a.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});

/* =========================
   HERO 3D SLIDER (auto)
========================= */
const hero3d = document.getElementById("hero3d");
if (hero3d) {
  const slides = [...hero3d.querySelectorAll(".slide")];
  let index = slides.findIndex(s => s.classList.contains("is-active"));
  if (index < 0) index = 0;

  function paint(i) {
    slides.forEach(s => s.classList.remove("is-prev", "is-active", "is-next"));
    const prev = (i - 1 + slides.length) % slides.length;
    const next = (i + 1) % slides.length;

    slides[prev].classList.add("is-prev");
    slides[i].classList.add("is-active");
    slides[next].classList.add("is-next");
  }

  paint(index);

  setInterval(() => {
    index = (index + 1) % slides.length;
    paint(index);
  }, 2600);
}

/* =========================
   FAQ (abre/fecha)
========================= */
document.querySelectorAll(".faq-item").forEach((item) => {
  const btn = item.querySelector(".faq-question");
  btn?.addEventListener("click", () => {
    const open = item.classList.contains("open");
    document.querySelectorAll(".faq-item.open").forEach((x) => x.classList.remove("open"));
    if (!open) item.classList.add("open");
  });
});

/* =========================
   SERVICES: clique no mobile (mostra imagem)
========================= */
const choiceItems = document.querySelectorAll(".choice__item");
choiceItems.forEach((item) => {
  item.addEventListener("click", (e) => {
    e.preventDefault();
    const isActive = item.classList.contains("is-active");
    choiceItems.forEach((i) => i.classList.remove("is-active"));
    if (!isActive) item.classList.add("is-active");
  });
});
document.addEventListener("click", (e) => {
  if (!e.target.closest(".choice__item")) {
    choiceItems.forEach((i) => i.classList.remove("is-active"));
  }
});

/* =========================
   PROCESS: sticky scroll troca cards
========================= */
const processSection = document.getElementById("process");
const steps = [...document.querySelectorAll(".step")];
const cards = [...document.querySelectorAll(".card")];
const TOTAL = steps.length;

let current = 0;
let rafIdProcess = null;

function animateTo(next) {
  if (next === current) return;
  cards[current].classList.remove("is-active");
  cards[next].classList.add("is-active");
  steps.forEach((b, i) => b.classList.toggle("is-active", i === next));
  current = next;
}

function onProcessScroll() {
  if (!processSection) return;
  if (rafIdProcess) return;

  rafIdProcess = requestAnimationFrame(() => {
    rafIdProcess = null;

    const rect = processSection.getBoundingClientRect();
    const viewH = window.innerHeight;

    const maxScroll = processSection.offsetHeight - viewH;
    const scrolled = clamp(-rect.top, 0, maxScroll);
    const progress = maxScroll === 0 ? 0 : scrolled / maxScroll;

    const index = clamp(Math.floor(progress * TOTAL), 0, TOTAL - 1);
    animateTo(index);
  });
}

steps.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (!processSection) return;
    const idx = Number(btn.dataset.step);
    const viewH = window.innerHeight;
    const maxScroll = processSection.offsetHeight - viewH;
    const target = (idx / (TOTAL - 1)) * maxScroll;
    const top = window.scrollY + processSection.getBoundingClientRect().top + target;
    window.scrollTo({ top, behavior: "smooth" });
  });
});

window.addEventListener("scroll", onProcessScroll, { passive: true });
window.addEventListener("resize", onProcessScroll);
onProcessScroll();

/* =========================
   HERO PHONE: 1 celular só + troca conforme scroll
========================= */
const heroPhones = document.getElementById("heroPhones");
const phoneImg = document.getElementById("phoneImg");
const phoneMock = document.getElementById("phoneMock");

let phoneIndex = 0;
let rafPhone = null;

function setPhone(i, urls) {
  if (!phoneImg) return;
  if (i === phoneIndex) return;
  phoneIndex = i;

  phoneImg.style.opacity = "0";
  setTimeout(() => {
    phoneImg.src = urls[i];
    phoneImg.style.opacity = "1";
  }, 120);
}

function updateHeroPhone() {
  if (!heroPhones || !phoneImg) return;
  if (rafPhone) return;

  rafPhone = requestAnimationFrame(() => {
    rafPhone = null;

    const urls = JSON.parse(heroPhones.getAttribute("data-phones") || "[]");
    if (!urls.length) return;

    const rect = heroPhones.getBoundingClientRect();
    const viewH = window.innerHeight;

    const maxScroll = heroPhones.offsetHeight - viewH;
    const scrolled = clamp(-rect.top, 0, maxScroll);
    const progress = maxScroll === 0 ? 0 : scrolled / maxScroll;

    const i = clamp(Math.floor(progress * urls.length), 0, urls.length - 1);
    setPhone(i, urls);

    if (phoneMock) {
      const tilt = (progress - 0.5) * 6;
      phoneMock.style.transform = `rotateY(${-14 + tilt}deg) rotateX(${6 - tilt}deg)`;
    }
  });
}

window.addEventListener("scroll", updateHeroPhone, { passive: true });
window.addEventListener("resize", updateHeroPhone);
updateHeroPhone();

/* =========================
   BOTÃO ↑ VOLTAR AO TOPO (aparece ao rolar)
========================= */
const fabTop = document.getElementById("fabTop");

function onScrollFab() {
  if (!fabTop) return;
  if (window.scrollY > 420) fabTop.classList.add("is-visible");
  else fabTop.classList.remove("is-visible");
}

window.addEventListener("scroll", onScrollFab, { passive: true });
onScrollFab();

fabTop?.addEventListener("click", (e) => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
});
