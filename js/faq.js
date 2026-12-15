document.addEventListener("DOMContentLoaded", () => {
  const faqButtons = document.querySelectorAll(".faq-q-btn");
  faqButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".faq-card");
      if (!card) return;

      const willOpen = !card.classList.contains("is-open");

      document.querySelectorAll(".faq-card.is-open").forEach((openCard) => {
        if (openCard !== card) {
          openCard.classList.remove("is-open");
          const otherBtn = openCard.querySelector(".faq-q-btn");
          if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
        }
      });

      card.classList.toggle("is-open", willOpen);
      btn.setAttribute("aria-expanded", String(willOpen));
    });
  });
});
