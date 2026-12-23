const cards = document.querySelectorAll(".project-card");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

cards.forEach((card) => {
  function resetTilt() {
    card.style.removeProperty("--card-rotate-x");
    card.style.removeProperty("--card-rotate-y");
  }

  card.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse" || reducedMotion.matches) {
      return;
    }

    const bounds = card.getBoundingClientRect();
    if (bounds.width === 0 || bounds.height === 0) {
      return;
    }

    const horizontalPosition = (event.clientX - bounds.left) / bounds.width;
    const verticalPosition = (event.clientY - bounds.top) / bounds.height;
    const rotateX = (0.5 - verticalPosition) * 10;
    const rotateY = (horizontalPosition - 0.5) * 10;

    card.style.setProperty("--card-rotate-x", `${rotateX}deg`);
    card.style.setProperty("--card-rotate-y", `${rotateY}deg`);
  });

  card.addEventListener("pointerleave", resetTilt);
  reducedMotion.addEventListener("change", (event) => {
    if (event.matches) {
      resetTilt();
    }
  });
});
