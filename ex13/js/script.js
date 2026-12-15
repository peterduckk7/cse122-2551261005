const loiChao = document.getElementById("loi-chao");

// Hiển thị số n (0 - 59) lên 2 ảnh: hàng chục và hàng đơn vị
function hienThi(ten, n) {
  const chuc = Math.floor(n / 10);
  const donVi = n % 10;

  const anhChuc = document.getElementById(ten + "-chuc");
  const anhDonVi = document.getElementById(ten + "-donvi");

  anhChuc.src = "images/0" + chuc + ".gif";
  anhChuc.alt = chuc;
  anhDonVi.src = "images/0" + donVi + ".gif";
  anhDonVi.alt = donVi;
}

function capNhat() {
  const bayGio = new Date();
  const gio = bayGio.getHours();

  hienThi("gio", gio);
  hienThi("phut", bayGio.getMinutes());
  hienThi("giay", bayGio.getSeconds());

  if (gio < 12) {
    loiChao.textContent = "Chào buổi sáng";
  } else if (gio < 18) {
    loiChao.textContent = "Chào buổi chiều";
  } else {
    loiChao.textContent = "Chào buổi tối";
  }
}

capNhat(); // chạy ngay, không chờ 1 giây đầu
setInterval(capNhat, 1000);
