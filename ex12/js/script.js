const form = document.getElementById("form-lich");
const ketQua = document.getElementById("ket-qua");
const loiChao = document.getElementById("loi-chao");

const dinhDangThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

// Cập nhật tờ lịch theo 3 ô nhập
function inLich() {
  const ngay = Number(document.getElementById("ngay").value);
  const thang = Number(document.getElementById("thang").value);
  const nam = Number(document.getElementById("nam").value);

  const date = new Date(nam, thang - 1, ngay);
  date.setFullYear(nam, thang - 1, ngay); // đúng cả với năm nhỏ hơn 100

  // Ngày không tồn tại (vd 31/2) sẽ bị Date tự chuyển sang tháng sau
  if (date.getDate() !== ngay || date.getMonth() !== thang - 1) {
    alert(`Ngày ${ngay}/${thang}/${nam} không tồn tại. Vui lòng nhập lại.`);
    return;
  }

  ketQua.querySelector(".nam").textContent = nam;
  ketQua.querySelector(".thang").textContent = `Tháng ${thang}`;
  ketQua.querySelector(".ngay").textContent = ngay;
  ketQua.querySelector(".thu").textContent = dinhDangThu.format(date);
}

// Lời chào theo giờ thực của máy tính
function chaoTheoBuoi() {
  const gio = new Date().getHours();

  if (gio < 12) {
    loiChao.textContent = "Chào buổi sáng!";
  } else if (gio < 18) {
    loiChao.textContent = "Chào buổi chiều!";
  } else {
    loiChao.textContent = "Chào buổi tối!";
  }
}

form.addEventListener("submit", function (event) {
  event.preventDefault(); // không tải lại trang
  inLich();
});

chaoTheoBuoi();
inLich();
