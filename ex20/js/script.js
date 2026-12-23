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

  const EFFECT_CLASS_PREFIX = "effect-";
  const ALL_EFFECT_CLASSES = Object.keys(EFFECTS).map((key) => `${EFFECT_CLASS_PREFIX}${key}`);

  const previewImage = document.getElementById("preview-image");
  const controlBar = document.getElementById("control-bar");
  const effectStatus = document.getElementById("effect-status");
  const effectButtons = Array.from(controlBar.querySelectorAll(".effect-button"));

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

  // Default active effect: Gray
  applyEffect("gray");
})();
