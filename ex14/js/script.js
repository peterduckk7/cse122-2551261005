"use strict";

(() => {
  const STORAGE_KEY = "color-scheme";

  const WONDERS = [
    {
      order: 1,
      name: "Vịnh Hạ Long",
      description: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
      image: "images/1-vinh-ha-long.jpg",
      alt: "Toàn cảnh Vịnh Hạ Long với các đảo đá vôi trên mặt biển Quảng Ninh",
    },
    {
      order: 2,
      name: "Hang Sơn Đoòng",
      description: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
      image: "images/2-son-doong.jpg",
      alt: "Ánh sáng tự nhiên và thảm thực vật bên trong Hang Sơn Đoòng, Quảng Bình",
    },
    {
      order: 3,
      name: "Thác Bản Giốc",
      description: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
      image: "images/3-thac-ban-gioc.jpg",
      alt: "Dòng thác Bản Giốc nhiều tầng đổ xuống giữa núi rừng Cao Bằng",
    },
    {
      order: 4,
      name: "Fansipan",
      description: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
      image: "images/4-fansipan.jpg",
      alt: "Biển mây bao phủ đỉnh núi Fansipan thuộc dãy Hoàng Liên Sơn, Lào Cai",
    },
    {
      order: 5,
      name: "Đồng bằng sông Cửu Long",
      description: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
      image: "images/5-mekong.jpg",
      alt: "Thuyền ghe nhộn nhịp trên sông nước Đồng bằng sông Cửu Long",
    },
    {
      order: 6,
      name: "Động Phong Nha",
      description: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
      image: "images/6-phong-nha.jpg",
      alt: "Khối thạch nhũ kỳ vĩ bên trong Động Phong Nha, Quảng Bình",
    },
  ];

  const wondersGrid = document.getElementById("wonders-grid");
  const themeToggle = document.getElementById("theme-toggle");
  const darkMediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  /**
   * Build a semantic card element for a single natural wonder.
   * @param {{ order: number, name: string, description: string, image: string, alt: string }} wonder
   * @returns {HTMLElement}
   */
  function createWonderCard(wonder) {
    const article = document.createElement("article");
    article.className = "wonder-card";

    const img = document.createElement("img");
    img.className = "wonder-image";
    img.src = wonder.image;
    img.alt = wonder.alt;
    img.width = 400;
    img.height = 150;
    img.decoding = "async";
    if (wonder.order > 3) {
      img.loading = "lazy";
    }

    const body = document.createElement("div");
    body.className = "wonder-body";

    const title = document.createElement("h3");
    title.className = "wonder-title";
    title.textContent = `${wonder.order}. ${wonder.name}`;

    const description = document.createElement("p");
    description.className = "wonder-description";
    description.textContent = wonder.description;

    body.append(title, description);
    article.append(img, body);
    return article;
  }

  /**
   * Render all wonders from the data array into the grid container.
   */
  function renderWonders() {
    if (!wondersGrid) {
      return;
    }

    const fragment = document.createDocumentFragment();
    WONDERS.forEach((wonder) => {
      fragment.append(createWonderCard(wonder));
    });
    wondersGrid.replaceChildren(fragment);
  }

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
      // Ignore storage errors when storage is blocked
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
      if (event.key === STORAGE_KEY) {
        applyTheme(getStoredTheme());
      }
    });
  }

  initThemeControl();
  renderWonders();
})();
