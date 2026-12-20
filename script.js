const passwordForm = document.querySelector("#password-form");
const passwordInput = document.querySelector("#password");
const passwordError = document.querySelector("#password-error");
const lockScreen = document.querySelector("#lock-screen");
const recap = document.querySelector("#recap");
const passwordHash = "40bfa8b41e31b751ced5c5666bfeaa66da4bc1635eedc882197d56dc28a61362";

function revealRecap() {
  lockScreen.removeEventListener("animationend", finishUnlock);
  lockScreen.hidden = true;
  recap.hidden = false;
  recap.classList.add("is-entering");
  document.querySelector("#page-title").focus();
}

function finishUnlock(event) {
  if (event.target !== lockScreen || event.animationName !== "unlock-exit") return;

  revealRecap();
}

passwordForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  passwordError.hidden = true;

  if (!globalThis.crypto?.subtle) {
    passwordError.textContent = "Şifre doğrulaması bu tarayıcıda kullanılamıyor.";
    passwordError.hidden = false;
    return;
  }

  const password = passwordInput.value.trim().toLocaleUpperCase("tr-TR");
  const encodedPassword = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest("SHA-256", encodedPassword);
  const enteredHash = Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");

  if (enteredHash !== passwordHash) {
    passwordError.textContent = "Bu şifre olmadı, bir daha dener misin? ♡";
    passwordError.hidden = false;
    passwordInput.select();
    return;
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealRecap();
  } else {
    lockScreen.addEventListener("animationend", finishUnlock);
    lockScreen.classList.add("is-unlocking");
  }
});

const slides = Array.from(document.querySelectorAll("[data-slide]"));
const previousButton = document.querySelector("#previous");
const nextButton = document.querySelector("#next");
const restartButton = document.querySelector("[data-restart]");
const progressFill = document.querySelector("#progress-fill");
const slideCount = document.querySelector("#slide-count");
const dotsContainer = document.querySelector("#story-dots");
let currentSlide = 0;

const dots = slides.map((slide, index) => {
  const dot = document.createElement("button");
  dot.className = "story-dot";
  dot.type = "button";
  dot.setAttribute("aria-label", `${index + 1}. sayfaya git`);
  dot.addEventListener("click", () => showSlide(index));
  dotsContainer.append(dot);
  return dot;
});

function showSlide(index) {
  const nextSlide = Math.max(0, Math.min(index, slides.length - 1));
  const direction = nextSlide >= currentSlide ? "forward" : "backward";
  currentSlide = nextSlide;

  slides.forEach((slide, slideIndex) => {
    const active = slideIndex === currentSlide;
    slide.hidden = !active;
    slide.classList.toggle("is-active", active);
    if (active) slide.dataset.direction = direction;
    slide.setAttribute("aria-hidden", String(!active));
    dots[slideIndex].setAttribute("aria-current", active ? "step" : "false");
  });

  previousButton.disabled = currentSlide === 0;
  nextButton.disabled = currentSlide === slides.length - 1;
  progressFill.style.width = `${((currentSlide + 1) / slides.length) * 100}%`;
  slideCount.textContent = `${String(currentSlide + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
}

previousButton.addEventListener("click", () => showSlide(currentSlide - 1));
nextButton.addEventListener("click", () => showSlide(currentSlide + 1));
document.querySelectorAll("[data-next]").forEach((button) => {
  button.addEventListener("click", () => showSlide(currentSlide + 1));
});
restartButton.addEventListener("click", () => showSlide(0));
document.querySelector(".wordmark").addEventListener("click", (event) => {
  event.preventDefault();
  showSlide(0);

  recap.addEventListener("animationend", (event) => {
    if (event.target === recap && event.animationName === "recap-reveal") {
      recap.classList.remove("is-entering");
    }
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") showSlide(currentSlide + 1);
  if (event.key === "ArrowLeft") showSlide(currentSlide - 1);
});

showSlide(0);
