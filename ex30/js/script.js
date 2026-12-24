"use strict";

(() => {
  const sidebarNav = document.getElementById("admin-sidebar-nav");
  const addForm = document.getElementById("add-assignment-form");
  const addDialog = document.getElementById("add-assignment-dialog");
  const titleInput = document.getElementById("assignment-title-input");
  const statusSelect = document.getElementById("assignment-status-select");
  const chapterList = document.getElementById("chapter-list");
  const submittedCountEl = document.getElementById("submitted-count");
  const liveStatus = document.getElementById("dashboard-live-status");
  const darkMediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  function syncBootstrapTheme() {
    document.documentElement.setAttribute(
      "data-bs-theme",
      darkMediaQuery.matches ? "dark" : "light"
    );
  }

  // Interactive active state switching on sidebar navigation links
  if (sidebarNav) {
    const navLinks = Array.from(sidebarNav.querySelectorAll(".nav-link"));

    sidebarNav.addEventListener("click", (event) => {
      const clickedLink = event.target.closest(".nav-link");
      if (!clickedLink) {
        return;
      }

      navLinks.forEach((link) => {
        const isCurrent = link === clickedLink;
        link.classList.toggle("active", isCurrent);
        link.classList.toggle("bg-primary", isCurrent);
        link.classList.toggle("rounded", isCurrent);
        link.classList.toggle("fg-opacity-50", !isCurrent);

        if (isCurrent) {
          link.setAttribute("aria-current", "page");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    });
  }

  // Interactive "+ Thêm bài tập" dialog submission appending to chapter progress list
  if (addForm && chapterList && titleInput && statusSelect) {
    addForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const rawTitle = titleInput.value.trim();
      if (!rawTitle) {
        titleInput.focus();
        return;
      }

      const [badgeTheme, badgeLabel] = statusSelect.value.split("|");
      const li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between align-items-center";

      const titleSpan = document.createElement("span");
      titleSpan.textContent = rawTitle;

      const badgeSpan = document.createElement("span");
      badgeSpan.className = `badge ${badgeTheme || "theme-primary"}`;
      badgeSpan.textContent = badgeLabel || "Mới mở 50%";

      li.append(titleSpan, badgeSpan);
      chapterList.append(li);

      if (badgeTheme === "theme-success" && submittedCountEl) {
        const currentSubmitted = Number.parseInt(submittedCountEl.textContent || "96", 10);
        if (!Number.isNaN(currentSubmitted)) {
          submittedCountEl.textContent = String(currentSubmitted + 1);
        }
      }

      if (liveStatus) {
        liveStatus.textContent = `Đã thêm mục mới: ${rawTitle} (${badgeSpan.textContent}).`;
      }

      addForm.reset();
      if (addDialog && typeof addDialog.close === "function") {
        addDialog.close();
      }
    });
  }

  syncBootstrapTheme();
  darkMediaQuery.addEventListener("change", syncBootstrapTheme);
})();
