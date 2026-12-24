"use strict";

(() => {
  const TAB_STORAGE_KEY = "cse122-ex28-active-tab";
  const carouselEl = document.getElementById("trinh");
  const slideStatusEl = document.getElementById("carousel-live-status");
  const tabButtons = Array.from(document.querySelectorAll('[data-bs-toggle="tab"]'));
  const darkMediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  /**
   * Synchronize Bootstrap 6 data-bs-theme with the user's OS color scheme preference.
   */
  function syncBootstrapTheme() {
    document.documentElement.setAttribute(
      "data-bs-theme",
      darkMediaQuery.matches ? "dark" : "light"
    );
  }

  /**
   * Announce the currently active slide title for screen readers.
   */
  function updateLiveSlideStatus() {
    if (!carouselEl || !slideStatusEl) {
      return;
    }
    const activeItem = carouselEl.querySelector(".carousel-item.active");
    const heading = activeItem ? activeItem.querySelector("h5") : null;
    if (heading && heading.textContent) {
      slideStatusEl.textContent = `Đang hiển thị địa danh: ${heading.textContent.trim()}`;
    }
  }

  if (carouselEl) {
    carouselEl.addEventListener("slid.bs.carousel", updateLiveSlideStatus);

    // Keyboard shortcut support (ArrowLeft / ArrowRight) when focused inside the carousel
    carouselEl.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        const prevBtn = carouselEl.querySelector('[data-bs-slide="prev"]');
        if (prevBtn) {
          event.preventDefault();
          prevBtn.click();
        }
      } else if (event.key === "ArrowRight") {
        const nextBtn = carouselEl.querySelector('[data-bs-slide="next"]');
        if (nextBtn) {
          event.preventDefault();
          nextBtn.click();
        }
      }
    });
  }

  // Persist selected tab across reloads within the same session
  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const target = button.getAttribute("data-bs-target");
      if (!target) {
        return;
      }
      try {
        window.sessionStorage.setItem(TAB_STORAGE_KEY, target);
      } catch {
        // Ignore storage errors when sessionStorage is restricted
      }
    });
  });

  syncBootstrapTheme();
  darkMediaQuery.addEventListener("change", syncBootstrapTheme);
  updateLiveSlideStatus();
})();
