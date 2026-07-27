const topButton = document.querySelector(".top-button");
const modalButtons = document.querySelectorAll(".open-modal");
const modals = document.querySelectorAll(".modal");
const revealItems = document.querySelectorAll(".reveal");

function updateTopButton() {
  if (!topButton) return;

  topButton.classList.toggle("is-visible", window.scrollY > 420);
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal(modal) {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

modalButtons.forEach((button) => {
  button.addEventListener("click", () => openModal(button.dataset.modal));
});

modals.forEach((modal) => {
  modal.addEventListener("click", (event) => {
    if (event.target === modal || event.target.classList.contains("modal-close")) {
      closeModal(modal);
    }
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  modals.forEach((modal) => {
    if (modal.classList.contains("is-open")) closeModal(modal);
  });
});

topButton?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener("scroll", () => {
  updateTopButton();
  revealOnScroll();
}, { passive: true });

function revealOnScroll() {
  revealItems.forEach((item) => {
    const offset = item.getBoundingClientRect().top;
    if (offset < window.innerHeight * 0.85) {
      item.classList.add("is-visible");
    }
  });
}

revealOnScroll();
updateTopButton();
