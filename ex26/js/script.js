"use strict";

(() => {
  const clubForm = document.getElementById("frmClb");
  const fullNameInput = document.getElementById("hoTen");
  const studentIdInput = document.getElementById("maSv");
  const classSelect = document.getElementById("lop");
  const resultAlert = document.getElementById("ketQua");

  if (!clubForm || !resultAlert) {
    return;
  }

  clubForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!clubForm.checkValidity()) {
      resultAlert.classList.add("d-none");
      clubForm.reportValidity();
      return;
    }

    const fullName = fullNameInput.value.trim();
    const studentId = studentIdInput.value.trim();
    const selectedClass = classSelect.value;
    const checkedSkill = clubForm.querySelector('input[name="kn"]:checked');
    const skillName = checkedSkill ? checkedSkill.value : "HTML5 / CSS3";

    resultAlert.textContent = `Đăng ký thành công: ${fullName} (${studentId} - ${selectedClass}) | Kỹ năng: ${skillName}`;
    resultAlert.classList.remove("d-none");
  });

  clubForm.addEventListener("reset", () => {
    resultAlert.textContent = "";
    resultAlert.classList.add("d-none");
  });
})();
