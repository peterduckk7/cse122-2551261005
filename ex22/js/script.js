"use strict";

(() => {
  const STORAGE_KEY = "cse122-ex22-theme";
  const themeSwitch = document.getElementById("theme-switch");
  const themeStatus = document.getElementById("theme-status");
  const systemDarkQuery = window.matchMedia("(prefers-color-scheme: dark)");

  function readSavedTheme() {
    try {
      const val = window.localStorage.getItem(STORAGE_KEY);
      return val === "dark" || val === "light" ? val : null;
    } catch {
      return null;
    }
  }

  function saveTheme(mode) {
    try {
      window.localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // Ignore storage write errors
    }
  }

  /**
   * Apply dark or light state on <body>, update ARIA switch state and live status text.
   * @param {boolean} isDark
   */
  function applyDarkMode(isDark) {
    document.body.classList.toggle("toi", isDark);
    document.body.classList.toggle("dark-mode", isDark);
    document.body.classList.toggle("light-mode", !isDark);

    themeSwitch.setAttribute("aria-checked", String(isDark));
    themeStatus.textContent = isDark
      ? "Đây là giao diện ở chế độ TỐI (đang bật)."
      : "Đây là giao diện ở chế độ SÁNG (đang bật).";
  }

  const saved = readSavedTheme();
  const initialDark = saved ? saved === "dark" : true;
  applyDarkMode(initialDark);

  themeSwitch.addEventListener("click", () => {
    const nextDark = !document.body.classList.contains("toi");
    applyDarkMode(nextDark);
    saveTheme(nextDark ? "dark" : "light");
  });

  systemDarkQuery.addEventListener("change", (event) => {
    if (!readSavedTheme()) {
      applyDarkMode(event.matches);
    }
  });
})();
