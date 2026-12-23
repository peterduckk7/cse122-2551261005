"use strict";

(() => {
  const THEME_STORAGE_KEY = "color-scheme";
  const TASKS_STORAGE_KEY = "cse122-ex16-tasks";

  const DEFAULT_TASKS = [
    { id: 1, title: "Đọc chương HTML5 cơ bản", done: true },
    { id: 2, title: "Làm bài tập CSS Grid", done: false },
    { id: 3, title: "Quay video OBS nộp bài", done: false },
  ];

  const todoForm = document.getElementById("todo-form");
  const todoInput = document.getElementById("todo-input");
  const todoList = document.getElementById("todo-list");
  const emptyState = document.getElementById("empty-state");
  const remainingCounter = document.getElementById("remaining-counter");
  const errorBanner = document.getElementById("form-error");
  const themeToggle = document.getElementById("theme-toggle");
  const darkMediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  let tasks = loadTasks();
  let nextTaskId = tasks.reduce((maxId, item) => Math.max(maxId, item.id), 0) + 1;

  /**
   * Load persisted tasks or seed with default sample tasks.
   * @returns {Array<{ id: number, title: string, done: boolean }>}
   */
  function loadTasks() {
    try {
      const raw = window.localStorage.getItem(TASKS_STORAGE_KEY);
      if (!raw) {
        return DEFAULT_TASKS.map((item) => ({ ...item }));
      }
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.filter(
          (item) =>
            item &&
            typeof item.id === "number" &&
            typeof item.title === "string" &&
            typeof item.done === "boolean"
        );
      }
    } catch {
      // Fallback to default tasks when storage is unavailable
    }
    return DEFAULT_TASKS.map((item) => ({ ...item }));
  }

  /**
   * Persist current task array to localStorage safely.
   */
  function saveTasks() {
    try {
      window.localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Ignore storage write errors
    }
  }

  function showError(message) {
    errorBanner.textContent = `Lỗi: ${message}`;
    errorBanner.hidden = false;
    todoInput.setAttribute("aria-invalid", "true");
    todoInput.setAttribute("aria-describedby", errorBanner.id);
    todoInput.focus();
  }

  function clearError() {
    errorBanner.textContent = "";
    errorBanner.hidden = true;
    todoInput.setAttribute("aria-invalid", "false");
    todoInput.removeAttribute("aria-describedby");
  }

  /**
   * Build a single accessible <li> element for a task.
   * @param {{ id: number, title: string, done: boolean }} task
   * @returns {HTMLLIElement}
   */
  function createTaskElement(task) {
    const li = document.createElement("li");
    li.className = task.done ? "todo-item done" : "todo-item";
    li.dataset.id = String(task.id);

    const toggleButton = document.createElement("button");
    toggleButton.type = "button";
    toggleButton.className = "task-toggle";
    toggleButton.setAttribute("aria-pressed", String(task.done));
    toggleButton.setAttribute(
      "aria-label",
      task.done
        ? `Bỏ đánh dấu hoàn thành: ${task.title}`
        : `Đánh dấu hoàn thành: ${task.title}`
    );

    const checkbox = document.createElement("span");
    checkbox.className = "task-checkbox";
    checkbox.setAttribute("aria-hidden", "true");

    const title = document.createElement("span");
    title.className = "task-title";
    title.textContent = task.title;

    toggleButton.append(checkbox, title);

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Xoá";
    deleteButton.setAttribute("aria-label", `Xoá công việc ${task.title}`);

    li.append(toggleButton, deleteButton);
    return li;
  }

  /**
   * Render the task list and update the remaining task counter.
   */
  function renderTasks() {
    const fragment = document.createDocumentFragment();
    tasks.forEach((task) => {
      fragment.append(createTaskElement(task));
    });
    todoList.replaceChildren(fragment);

    emptyState.hidden = tasks.length > 0;

    const remainingCount = tasks.filter((task) => !task.done).length;
    remainingCounter.textContent = `Còn ${remainingCount} việc chưa hoàn thành`;
  }

  function addTask(rawTitle) {
    const title = rawTitle.trim();
    if (!title) {
      showError("Vui lòng nhập nội dung công việc trước khi thêm.");
      return;
    }

    clearError();
    tasks = [...tasks, { id: nextTaskId, title, done: false }];
    nextTaskId += 1;
    saveTasks();
    renderTasks();
    todoInput.value = "";
    todoInput.focus();
  }

  function toggleTask(taskId) {
    tasks = tasks.map((task) =>
      task.id === taskId ? { ...task, done: !task.done } : task
    );
    saveTasks();
    renderTasks();
  }

  function deleteTask(taskId) {
    tasks = tasks.filter((task) => task.id !== taskId);
    saveTasks();
    renderTasks();
  }

  todoForm.addEventListener("submit", (event) => {
    event.preventDefault();
    addTask(todoInput.value);
  });

  todoInput.addEventListener("input", () => {
    if (!errorBanner.hidden && todoInput.value.trim().length > 0) {
      clearError();
    }
  });

  todoList.addEventListener("click", (event) => {
    const item = event.target.closest(".todo-item");
    if (!item) {
      return;
    }
    const taskId = Number.parseInt(item.dataset.id, 10);

    if (event.target.closest(".delete-button")) {
      deleteTask(taskId);
    } else if (event.target.closest(".task-toggle")) {
      toggleTask(taskId);
    }
  });

  function getStoredTheme() {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      return saved === "light" || saved === "dark" ? saved : null;
    } catch {
      return null;
    }
  }

  function setStoredTheme(theme) {
    try {
      if (theme) {
        window.localStorage.setItem(THEME_STORAGE_KEY, theme);
      } else {
        window.localStorage.removeItem(THEME_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }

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
      if (event.key === THEME_STORAGE_KEY) {
        applyTheme(getStoredTheme());
      }
    });
  }

  initThemeControl();
  renderTasks();
})();
