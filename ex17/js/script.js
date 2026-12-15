const form = document.getElementById("form-dk");
const hoTen = document.getElementById("ho-ten");
const email = document.getElementById("email");
const matKhau = document.getElementById("mat-khau");
const xacNhan = document.getElementById("xac-nhan");
const thanhCong = document.getElementById("thanh-cong");

const mauEmail = /^[^\s@]+@([^\s@.]+\.)+[^\s@.]{2,}$/;

const kiemTra = {
  "ho-ten": () => {
    const v = hoTen.value.trim();
    if (v === "") return "Họ và tên không được để trống";
    if (v.length < 2) return "Họ và tên phải có ít nhất 2 ký tự";
    return "";
  },
  "email": () => {
    const v = email.value.trim();
    if (v === "") return "Email không được để trống";
    if (!v.includes("@")) return "Email không hợp lệ (thiếu ký tự @)";
    if (!mauEmail.test(v)) return "Email không hợp lệ (thiếu tên miền)";
    return "";
  },
  "mat-khau": () =>
    matKhau.value.length < 6 ? "Mật khẩu phải có ít nhất 6 ký tự" : "",
  "xac-nhan": () => {
    if (xacNhan.value === "") return "Vui lòng nhập lại mật khẩu";
    if (xacNhan.value !== matKhau.value) return "Mật khẩu xác nhận không khớp";
    return "";
  }
};

function hienThi(o) {
  const loi = kiemTra[o.id]();
  const tb = o.nextElementSibling;

  o.className = loi ? "loi" : "ok";
  tb.className = loi ? "tb loi" : "tb ok";
  tb.textContent = loi ? "✗ " + loi : "✓ Hợp lệ";

  return loi === "";
}

const cacO = [hoTen, email, matKhau, xacNhan];

cacO.forEach((o) => {
  o.addEventListener("input", () => {
    thanhCong.textContent = "";
    hienThi(o);
    if (o === matKhau && xacNhan.value !== "") hienThi(xacNhan);
  });
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const ketQua = cacO.map(hienThi); // kiểm tra đủ cả 4 ô

  if (ketQua.every(Boolean)) {
    thanhCong.textContent = "Đăng ký thành công!";
  } else {
    thanhCong.textContent = "";
    cacO[ketQua.indexOf(false)].focus();
  }
});
