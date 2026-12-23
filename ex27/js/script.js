const dialogElement = document.getElementById("md");
const dialogTitle = document.getElementById("mdTitle");
const dialogBody = document.getElementById("mdBody");

function populateDialogFromTrigger(trigger) {
  if (!trigger || !dialogTitle || !dialogBody) {
    return;
  }
  const title = trigger.getAttribute("data-title");
  const info = trigger.getAttribute("data-info");
  if (title) {
    dialogTitle.textContent = title;
  }
  if (info) {
    dialogBody.textContent = info;
  }
}

if (dialogElement) {
  dialogElement.addEventListener("show.bs.dialog", (event) => {
    populateDialogFromTrigger(event.relatedTarget);
  });
}

document.addEventListener("click", (event) => {
  const trigger = event.target.closest('[data-bs-toggle="dialog"][data-bs-target="#md"]');
  if (trigger) {
    populateDialogFromTrigger(trigger);
  }
});
