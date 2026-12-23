const gallery = document.querySelector("[data-gallery]");

if (gallery) {
  const slides = Array.from(gallery.querySelectorAll("[data-gallery-slide]"));
  const indicators = Array.from(gallery.querySelectorAll("[data-gallery-dot]"));
  const status = gallery.querySelector("[data-gallery-status]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let activeIndex = slides.findIndex((slide) => slide.classList.contains("is-active"));
  let isPaused = reducedMotion.matches;
  let timer;

  function showSlide(index, announce = false) {
    activeIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === activeIndex;
      slide.classList.toggle("is-active", isActive);
      slide.setAttribute("aria-hidden", String(!isActive));
      slide.setAttribute("aria-label", `${slideIndex + 1} sur ${slides.length}`);
      indicators[slideIndex].setAttribute("aria-pressed", String(isActive));
    });

    if (announce) {
      status.textContent = `Image ${activeIndex + 1} sur ${slides.length}`;
    }
  }

  function updateAutoplay() {
    window.clearInterval(timer);

    if (!isPaused && !document.hidden && slides.length > 1) {
      timer = window.setInterval(() => showSlide(activeIndex + 1), 5000);
    }
  }

  indicators.forEach((indicator, index) => {
    indicator.addEventListener("click", () => {
      showSlide(index, true);
      updateAutoplay();
    });
  });

  document.addEventListener("visibilitychange", updateAutoplay);
  reducedMotion.addEventListener("change", (event) => {
    if (event.matches) {
      isPaused = true;
      updateAutoplay();
    }
  });

  updateAutoplay();
}
