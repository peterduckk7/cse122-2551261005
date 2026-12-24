const PAGES_DATA = {
  1: [
    { order: 1, id: "2251172001", name: "Nguyễn Văn An", className: "64KTPM1", gpa: "8.6", passed: true },
    { order: 2, id: "2251172002", name: "Trần Thị Bình", className: "64KTPM1", gpa: "7.9", passed: true },
    { order: 3, id: "2251172003", name: "Lê Hoàng Cường", className: "64KTPM2", gpa: "6.5", passed: true },
    { order: 4, id: "2251172004", name: "Phạm Minh Dũng", className: "64KTPM2", gpa: "4.2", passed: false },
    { order: 5, id: "2251172005", name: "Hoàng Thu Hà", className: "64CNTT1", gpa: "9.1", passed: true },
  ],
  2: [
    { order: 6, id: "2251172006", name: "Vũ Quang Huy", className: "64CNTT1", gpa: "8.2", passed: true },
    { order: 7, id: "2251172007", name: "Đặng Ngọc Lan", className: "64HTTT1", gpa: "7.4", passed: true },
    { order: 8, id: "2251172008", name: "Bùi Tuấn Minh", className: "64HTTT1", gpa: "4.5", passed: false },
    { order: 9, id: "2251172009", name: "Ngô Phương Thảo", className: "64KTPM1", gpa: "8.9", passed: true },
    { order: 10, id: "2251172010", name: "Đỗ Đức Thành", className: "64CNTT1", gpa: "7.1", passed: true },
  ],
  3: [
    { order: 11, id: "2251172011", name: "Lý Minh Khôi", className: "64KTPM2", gpa: "8.4", passed: true },
    { order: 12, id: "2251172012", name: "Phan Thanh Trúc", className: "64HTTT1", gpa: "9.3", passed: true },
    { order: 13, id: "2251172013", name: "Trịnh Quốc Bảo", className: "64CNTT1", gpa: "6.8", passed: true },
    { order: 14, id: "2251172014", name: "Mai Khánh Linh", className: "64KTPM1", gpa: "3.9", passed: false },
    { order: 15, id: "2251172015", name: "Đinh Văn Đức", className: "64KTPM1", gpa: "9.5", passed: true },
  ],
};

const pagination = document.getElementById("student-pagination");
const tableBody = document.getElementById("student-table-body");
const statusRegion = document.getElementById("pagination-status");
const darkMediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

function syncBootstrapTheme() {
  document.documentElement.setAttribute(
    "data-bs-theme",
    darkMediaQuery.matches ? "dark" : "light"
  );
}

/**
 * Create a single <tr> element safely without innerHTML.
 * @param {{ order: number, id: string, name: string, className: string, gpa: string, passed: boolean }} student
 * @returns {HTMLTableRowElement}
 */
function buildStudentRow(student) {
  const row = document.createElement("tr");
  const fields = [String(student.order), student.id, student.name, student.className, student.gpa];

  fields.forEach((value) => {
    const cell = document.createElement("td");
    cell.textContent = value;
    row.append(cell);
  });

  const statusCell = document.createElement("td");
  const badge = document.createElement("span");
  badge.className = student.passed ? "badge theme-success" : "badge theme-warning";
  badge.textContent = student.passed ? "Đạt" : "Thi lại";
  statusCell.append(badge);
  row.append(statusCell);

  return row;
}

if (pagination && tableBody) {
  const pageItems = Array.from(pagination.querySelectorAll(".page-item[data-page]"));
  const prevItem = pagination.querySelector('.page-item[data-nav="prev"]');
  const nextItem = pagination.querySelector('.page-item[data-nav="next"]');
  let currentPage = 1;

  function renderPageRows(pageNumber) {
    const records = PAGES_DATA[pageNumber] || PAGES_DATA[1];
    const fragment = document.createDocumentFragment();
    records.forEach((student) => {
      fragment.append(buildStudentRow(student));
    });
    tableBody.replaceChildren(fragment);

    if (statusRegion) {
      statusRegion.textContent = `Đang hiển thị trang ${pageNumber} trên ${pageItems.length} (${records.length} sinh viên).`;
    }
  }

  function syncPaginationState(targetPage) {
    currentPage = Math.min(Math.max(targetPage, 1), pageItems.length);
    renderPageRows(currentPage);

    pageItems.forEach((item) => {
      const pageNumber = Number.parseInt(item.dataset.page || "1", 10);
      const isCurrent = pageNumber === currentPage;
      const link = item.querySelector(".page-link");

      item.classList.toggle("active", isCurrent);
      if (link) {
        if (isCurrent) {
          link.setAttribute("aria-current", "page");
        } else {
          link.removeAttribute("aria-current");
        }
      }
    });

    if (prevItem) {
      const isFirst = currentPage === 1;
      prevItem.classList.toggle("disabled", isFirst);
      const link = prevItem.querySelector(".page-link");
      if (link) {
        link.setAttribute("aria-disabled", String(isFirst));
        link.tabIndex = isFirst ? -1 : 0;
      }
    }

    if (nextItem) {
      const isLast = currentPage === pageItems.length;
      nextItem.classList.toggle("disabled", isLast);
      const link = nextItem.querySelector(".page-link");
      if (link) {
        link.setAttribute("aria-disabled", String(isLast));
        link.tabIndex = isLast ? -1 : 0;
      }
    }
  }

  pagination.addEventListener("click", (event) => {
    const clickedItem = event.target.closest(".page-item");
    if (!clickedItem || clickedItem.classList.contains("disabled")) {
      event.preventDefault();
      return;
    }

    event.preventDefault();
    if (clickedItem.dataset.page) {
      syncPaginationState(Number.parseInt(clickedItem.dataset.page, 10));
    } else if (clickedItem.dataset.nav === "prev") {
      syncPaginationState(currentPage - 1);
    } else if (clickedItem.dataset.nav === "next") {
      syncPaginationState(currentPage + 1);
    }
  });

  // Keyboard navigation support (ArrowLeft / ArrowRight) when focused inside pagination
  pagination.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" && currentPage > 1) {
      event.preventDefault();
      syncPaginationState(currentPage - 1);
    } else if (event.key === "ArrowRight" && currentPage < pageItems.length) {
      event.preventDefault();
      syncPaginationState(currentPage + 1);
    }
  });
}

syncBootstrapTheme();
darkMediaQuery.addEventListener("change", syncBootstrapTheme);
