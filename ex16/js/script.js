const form = document.getElementById("thanh-nhap");
const oNhap = document.getElementById("o-nhap");
const danhSach = document.getElementById("danh-sach");
const chanTrang = document.getElementById("chan-trang");

// Mảng trạng thái công việc
let congViec = [
  { ten: "Đọc chương HTML5 cơ bản", done: true },
  { ten: "Làm bài tập CSS Grid", done: false },
  { ten: "Quay video OBS nộp bài", done: false }
];

// Vẽ lại danh sách từ mảng
function hienThi() {
  danhSach.innerHTML = "";

  congViec.forEach((viec, i) => {
    const li = document.createElement("li");
    if (viec.done) li.classList.add("done");

    const oKiem = document.createElement("button");
    oKiem.type = "button";
    oKiem.className = "o-kiem";
    oKiem.setAttribute("aria-label", "Đánh dấu hoàn thành: " + viec.ten);
    oKiem.setAttribute("aria-pressed", viec.done);

    const ten = document.createElement("span");
    ten.className = "ten-viec";
    ten.textContent = viec.ten; // textContent để tránh chèn mã HTML

    const nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.className = "nut-xoa";
    nutXoa.textContent = "Xoá";

    // Bấm vào dòng hoặc ô vuông: đổi trạng thái
    li.addEventListener("click", () => {
      viec.done = !viec.done;
      hienThi();
    });

    // Bấm Xoá: không làm đổi trạng thái của dòng
    nutXoa.addEventListener("click", (e) => {
      e.stopPropagation();
      congViec.splice(i, 1);
      hienThi();
    });

    li.append(oKiem, ten, nutXoa);
    danhSach.appendChild(li);
  });

  const conLai = congViec.filter((viec) => !viec.done).length;
  chanTrang.textContent = `Còn ${conLai} việc chưa hoàn thành`;
}

// Nút Thêm và phím Enter đều gửi form
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const ten = oNhap.value.trim();
  if (ten === "") return;

  congViec.push({ ten: ten, done: false });
  oNhap.value = "";
  oNhap.focus();
  hienThi();
});

hienThi();
