"use strict";

(() => {
  const EFFECTS = {
    gray: { label: "Gray", css: "filter: grayscale(1)" },
    xray: { label: "Xray", css: "filter: grayscale(1) invert(1) contrast(1.25)" },
    invert: { label: "Invert", css: "filter: invert(1)" },
    fliph: { label: "FlipH", css: "transform: scaleX(-1)" },
    flipv: { label: "FlipV", css: "transform: scaleY(-1)" },
    glow: { label: "Glow", css: "filter: drop-shadow(0 0 12px gold) brightness(1.08)" },
    shadow: { label: "Shadow", css: "filter: drop-shadow(6px 6px 8px rgba(0, 0, 0, 0.8))" },
    "bold-shadow": { label: "Bold Shadow", css: "filter: drop-shadow(10px 10px 0 rgba(0, 0, 0, 0.92))" },
    dropshadow: { label: "DropShadow", css: "filter: drop-shadow(8px 10px 4px rgba(13, 110, 253, 0.8))" },
    blur: { label: "Blur", css: "filter: blur(4px)" },
    wave: { label: "Wave", css: "filter: url(#wave-filter)" },
    mask: { label: "Mask", css: "filter: brightness(0) invert(82%) sepia(54%)" },
    alpha: { label: "Alpha", css: "filter: opacity(0.45)" },
  };

  const STORAGE_KEY = "color-scheme";
  const EFFECT_CLASS_PREFIX = "effect-";
  const ALL_EFFECT_CLASSES = Object.keys(EFFECTS).map((key) => `${EFFECT_CLASS_PREFIX}${key}`);

  const previewImage = document.getElementById("preview-image");
  const controlBar = document.getElementById("control-bar");
  const effectStatus = document.getElementById("effect-status");
  const themeToggle = document.getElementById("theme-toggle");
  const effectButtons = Array.from(controlBar.querySelectorAll(".effect-button"));
  const lightMediaQuery = window.matchMedia("(prefers-color-scheme: light)");

  /**
   * Update the polite status line using safe DOM nodes.
   * @param {{ label: string, css: string }} effectMeta
   */
  function updateStatusText(effectMeta) {
    const labelStrong = document.createElement("strong");
    labelStrong.textContent = effectMeta.label;

    const codeTag = document.createElement("code");
    codeTag.textContent = effectMeta.css;

    effectStatus.replaceChildren(
      document.createTextNode("Đang áp dụng: "),
      labelStrong,
      document.createTextNode(" ("),
      codeTag,
      document.createTextNode(")")
    );
  }

  /**
   * Activate the chosen filter effect on the preview image and button bar.
   * @param {string} effectKey
   */
  function applyEffect(effectKey) {
    const effectMeta = EFFECTS[effectKey];
    if (!effectMeta || !previewImage) {
      return;
    }

    previewImage.classList.remove(...ALL_EFFECT_CLASSES);
    previewImage.classList.add(`${EFFECT_CLASS_PREFIX}${effectKey}`);

    effectButtons.forEach((button) => {
      const isSelected = button.dataset.effect === effectKey;
      button.classList.toggle("is-active", isSelected);
      button.setAttribute("aria-pressed", String(isSelected));
    });

    updateStatusText(effectMeta);
  }

  controlBar.addEventListener("click", (event) => {
    const button = event.target.closest(".effect-button");
    if (!button || !button.dataset.effect) {
      return;
    }
    applyEffect(button.dataset.effect);
  });

  controlBar.addEventListener("keydown", (event) => {
    const currentButton = event.target.closest(".effect-button");
    if (!currentButton) {
      return;
    }

    const currentIndex = effectButtons.indexOf(currentButton);
    if (currentIndex === -1) {
      return;
    }

    let nextIndex = -1;
    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % effectButtons.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + effectButtons.length) % effectButtons.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = effectButtons.length - 1;
    }

    if (nextIndex !== -1) {
      event.preventDefault();
      const targetButton = effectButtons[nextIndex];
      targetButton.focus();
      if (targetButton.dataset.effect) {
        applyEffect(targetButton.dataset.effect);
      }
    }
  });

  function getStoredTheme() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === "light" || saved === "dark" ? saved : null;
    } catch {
      return null;
    }
  }

  function setStoredTheme(theme) {
    try {
      if (theme) {
        window.localStorage.setItem(STORAGE_KEY, theme);
      } else {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Ignore storage write errors when storage is restricted
    }
  }

  function applyTheme(storedTheme) {
    const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
    const systemTheme = lightMediaQuery.matches ? "light" : "dark";
    const resolvedTheme = storedTheme ?? systemTheme;

    if (colorSchemeMeta) {
      colorSchemeMeta.setAttribute("content", storedTheme ?? "light dark");
    }

    if (storedTheme) {
      document.documentElement.dataset.theme = storedTheme;
    } else {
      delete document.documentElement.dataset.theme;
    }

    if (!themeToggle) {
      return;
    }

    const isDark = resolvedTheme === "dark";
    const iconEl = themeToggle.querySelector(".theme-toggle-icon");
    const labelEl = themeToggle.querySelector(".theme-toggle-label");

    if (iconEl) {
      iconEl.textContent = isDark ? "☀️" : "🌙";
    }
    if (labelEl) {
      labelEl.textContent = isDark ? "Sáng" : "Tối";
    }

    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối"
    );
  }

  function initThemeControl() {
    applyTheme(getStoredTheme());

    if (themeToggle) {
      themeToggle.addEventListener("click", () => {
        const systemTheme = lightMediaQuery.matches ? "light" : "dark";
        const currentRendered = getStoredTheme() ?? systemTheme;
        const targetTheme = currentRendered === "dark" ? "light" : "dark";
        const nextStored = targetTheme === systemTheme ? null : targetTheme;

        setStoredTheme(nextStored);
        applyTheme(nextStored);
      });
    }

    lightMediaQuery.addEventListener("change", () => {
      if (!getStoredTheme()) {
        applyTheme(null);
      }
    });

    window.addEventListener("storage", (event) => {
      if (event.key === STORAGE_KEY) {
        applyTheme(getStoredTheme());
      }
    });
  }

  // Default active effect: Gray
  initThemeControl();
  applyEffect("gray");
})();
