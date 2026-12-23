const pagination = document.getElementById("student-pagination");

if (pagination) {
  const pageItems = Array.from(pagination.querySelectorAll(".page-item[data-page]"));
  const prevItem = pagination.querySelector('.page-item[data-nav="prev"]');
  const nextItem = pagination.querySelector('.page-item[data-nav="next"]');
  let currentPage = 1;

  function syncPaginationState(targetPage) {
    currentPage = Math.min(Math.max(targetPage, 1), pageItems.length);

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
}
