"use strict";

(() => {
  const STORAGE_KEY = "color-scheme";
  const MIN_YEAR = 1;
  const MAX_YEAR = 9999;

  const calendarForm = document.getElementById("calendar-form");
  const calendarSheet = document.getElementById("calendar-result");
  const yearDisplay = document.getElementById("calendar-year");
  const monthDisplay = document.getElementById("calendar-month");
  const dayDisplay = document.getElementById("calendar-day");
  const weekdayDisplay = document.getElementById("calendar-weekday");
  const greetingElement = document.getElementById("greeting-message");
  const errorBanner = document.getElementById("form-error");

  const dayInput = document.getElementById("day-input");
  const monthInput = document.getElementById("month-input");
  const yearInput = document.getElementById("year-input");
  const themeToggle = document.getElementById("theme-toggle");

  const dateInputs = [dayInput, monthInput, yearInput];
  const weekdayFormatter = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });
  const darkMediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  /**
   * Format Vietnamese weekday name with capitalized words (e.g., "Thứ Năm", "Chủ Nhật").
   * @param {Date} date
   * @returns {string}
   */
  function formatVietnameseWeekday(date) {
    const raw = weekdayFormatter.format(date);
    return raw.replace(/(^|\s)\S/gu, (char) => char.toUpperCase());
  }

  /**
   * Build a greeting message based on the current computer hour.
   * @param {number} hour - Hour in 0..23 range
   * @returns {string}
   */
  function getGreetingByHour(hour) {
    if (hour < 12) {
      return "Chào buổi sáng!";
    }
    if (hour < 18) {
      return "Chào buổi chiều!";
    }
    return "Chào buổi tối!";
  }

  /**
   * Update the greeting text using the current system clock.
   */
  function updateGreeting() {
    const currentHour = new Date().getHours();
    greetingElement.textContent = getGreetingByHour(currentHour);
  }

  /**
   * Parse an integer field value cleanly.
   * @param {HTMLInputElement} input
   * @returns {number}
   */
  function parseIntegerInput(input) {
    const trimmed = input.value.trim();
    if (!/^-?\d+$/.test(trimmed)) {
      return Number.NaN;
    }
    return Number.parseInt(trimmed, 10);
  }

  /**
   * Show an accessible inline validation error and mark failing fields.
   * @param {string} message
   * @param {HTMLInputElement[]} invalidFields
   */
  function showFormError(message, invalidFields) {
    clearFormError();
    errorBanner.textContent = `Lỗi: ${message}`;
    errorBanner.hidden = false;

    invalidFields.forEach((field) => {
      field.setAttribute("aria-invalid", "true");
      field.setAttribute("aria-describedby", errorBanner.id);
    });

    if (invalidFields.length > 0) {
      invalidFields[0].focus();
    }
  }

  /**
   * Reset all inline validation error states.
   */
  function clearFormError() {
    errorBanner.textContent = "";
    errorBanner.hidden = true;

    dateInputs.forEach((field) => {
      field.setAttribute("aria-invalid", "false");
      field.removeAttribute("aria-describedby");
    });
  }

  /**
   * Validate Day, Month, and Year values and construct an exact Date object.
   * @returns {{ valid: true, day: number, month: number, year: number, date: Date } | { valid: false, message: string, invalidFields: HTMLInputElement[] }}
   */
  function validateDateInputs() {
    const day = parseIntegerInput(dayInput);
    const month = parseIntegerInput(monthInput);
    const year = parseIntegerInput(yearInput);

    if (!Number.isInteger(day) || day < 1 || day > 31) {
      return {
        valid: false,
        message: "Vui lòng nhập Ngày hợp lệ trong khoảng từ 1 đến 31.",
        invalidFields: [dayInput],
      };
    }

    if (!Number.isInteger(month) || month < 1 || month > 12) {
      return {
        valid: false,
        message: "Vui lòng nhập Tháng hợp lệ trong khoảng từ 1 đến 12.",
        invalidFields: [monthInput],
      };
    }

    if (!Number.isInteger(year) || year < MIN_YEAR || year > MAX_YEAR) {
      return {
        valid: false,
        message: `Vui lòng nhập Năm hợp lệ trong khoảng từ ${MIN_YEAR} đến ${MAX_YEAR}.`,
        invalidFields: [yearInput],
      };
    }

    const date = new Date(year, month - 1, day);
    date.setFullYear(year, month - 1, day);

    const isExactCalendarDate =
      date.getFullYear() === year &&
      date.getMonth() === month - 1 &&
      date.getDate() === day;

    if (!isExactCalendarDate) {
      return {
        valid: false,
        message: `Ngày ${day}/${month}/${year} không tồn tại trong lịch dương. Vui lòng kiểm tra lại.`,
        invalidFields: [dayInput, monthInput],
      };
    }

    return { valid: true, day, month, year, date };
  }

  /**
   * Render the tear-off calendar sheet for the validated date.
   * @param {boolean} animate
   */
  function renderCalendar(animate = false) {
    const result = validateDateInputs();

    if (!result.valid) {
      showFormError(result.message, result.invalidFields);
      return;
    }

    clearFormError();

    const { day, month, year, date } = result;
    yearDisplay.textContent = String(year);
    monthDisplay.textContent = `Tháng ${month}`;
    dayDisplay.textContent = String(day);
    weekdayDisplay.textContent = formatVietnameseWeekday(date);

    if (animate) {
      calendarSheet.classList.add("is-updating");
      window.setTimeout(() => {
        calendarSheet.classList.remove("is-updating");
      }, 150);
    }
  }

  /**
   * Safely read stored color-scheme preference.
   * @returns {"light" | "dark" | null}
   */
  function getStoredTheme() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === "light" || saved === "dark" ? saved : null;
    } catch {
      return null;
    }
  }

  /**
   * Safely persist or remove color-scheme override.
   * @param {"light" | "dark" | null} theme
   */
  function setStoredTheme(theme) {
    try {
      if (theme) {
        window.localStorage.setItem(STORAGE_KEY, theme);
      } else {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors when storage is unavailable
    }
  }

  /**
   * Apply the active color scheme to <meta>, <html>, and the toggle button.
   * @param {"light" | "dark" | null} storedTheme
   */
  function applyTheme(storedTheme) {
    const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
    const resolvedTheme = storedTheme ?? (darkMediaQuery.matches ? "dark" : "light");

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

  /**
   * Initialize dark mode synchronization and two-state manual override toggle.
   */
  function initThemeControl() {
    applyTheme(getStoredTheme());

    if (themeToggle) {
      themeToggle.addEventListener("click", () => {
        const systemTheme = darkMediaQuery.matches ? "dark" : "light";
        const currentRendered = getStoredTheme() ?? systemTheme;
        const targetTheme = currentRendered === "dark" ? "light" : "dark";
        const nextStored = targetTheme === systemTheme ? null : targetTheme;

        setStoredTheme(nextStored);
        applyTheme(nextStored);
      });
    }

    darkMediaQuery.addEventListener("change", () => {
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

  // Handle form submission without reloading the page
  calendarForm.addEventListener("submit", (event) => {
    event.preventDefault();
    renderCalendar(true);
  });

  // Clear error highlight as soon as the user starts fixing a field
  dateInputs.forEach((input) => {
    input.addEventListener("input", () => {
      if (!errorBanner.hidden) {
        clearFormError();
      }
    });
  });

  // Initial render
  initThemeControl();
  updateGreeting();
  renderCalendar(false);

  // Keep greeting accurate if the page stays open across time-of-day boundaries
  window.setInterval(updateGreeting, 60000);
})();
