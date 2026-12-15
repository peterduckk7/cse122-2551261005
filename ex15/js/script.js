const dongPhepTinh = document.getElementById("phep-tinh");
const dongKetQua = document.getElementById("ket-qua");

let bieuThuc = "";   // ví dụ: "12+8*3"
let vuaTinh = false; // vừa bấm "=" hay chưa

// ----- Tính biểu thức an toàn (không dùng eval) -----
function tinh(chuoi) {
  const tokens = chuoi.match(/(\d+\.?\d*|\.\d+)(e[+-]?\d+)?|[-+*/%()]/g) || [];
  let i = 0;

  // Cộng, trừ
  function bieu() {
    let v = hang();
    while (tokens[i] === "+" || tokens[i] === "-") {
      v = tokens[i++] === "+" ? v + hang() : v - hang();
    }
    return v;
  }

  // Nhân, chia (làm trước cộng, trừ)
  function hang() {
    let v = thuaSo();
    while (tokens[i] === "*" || tokens[i] === "/") {
      v = tokens[i++] === "*" ? v * thuaSo() : v / thuaSo();
    }
    return v;
  }

  // Số, dấu âm, ngoặc và %
  function thuaSo() {
    const t = tokens[i++];
    if (t === "-") return -thuaSo();

    let v;
    if (t === "(") {
      v = bieu();
      if (tokens[i++] !== ")") return NaN;
    } else {
      v = Number(t);
    }

    while (tokens[i] === "%") {
      v /= 100;
      i++;
    }
    return v;
  }

  const kq = bieu();
  if (i !== tokens.length || !Number.isFinite(kq)) return NaN;
  return Number(kq.toPrecision(12)); // tránh 0.1+0.2 = 0.30000000000000004
}

// ----- Hiển thị -----
function dinhDang(s) {
  return s
    .replace(/(?<=[\d.%)])[-+*/]/g, " $& ")
    .replace(/\*/g, "×")
    .replace(/\//g, "÷")
    .replace(/-/g, "−");
}

function hienThi() {
  dongPhepTinh.textContent = dinhDang(bieuThuc);
}

// ----- Xử lý phím -----
function bamPhim(phim) {
  if (phim === "C") {
    bieuThuc = "";
    vuaTinh = false;
    dongKetQua.textContent = "0";
    hienThi();
    return;
  }

  const soMo = bieuThuc.split("(").length - 1;
  const soDong = bieuThuc.split(")").length - 1;

  if (phim === "=") {
    if (!bieuThuc || vuaTinh) return;
    bieuThuc += ")".repeat(Math.max(0, soMo - soDong)); // tự đóng ngoặc
    hienThi();
    const kq = tinh(bieuThuc);
    dongKetQua.textContent = Number.isNaN(kq) ? "Lỗi" : dinhDang(String(kq));
    vuaTinh = true;
    return;
  }

  // Sau khi ra kết quả: phép tính thì làm tiếp, số thì bắt đầu mới
  if (vuaTinh) {
    const kq = tinh(bieuThuc);
    const lamTiep = /^[-+*/%]$/.test(phim) && !Number.isNaN(kq);
    bieuThuc = lamTiep ? String(kq) : "";
    vuaTinh = false;
  }

  const cuoi = bieuThuc.slice(-1);
  const sauSo = /[\d.%)]/.test(cuoi); // phía trước đã là một giá trị

  // Một nút ( ) tự chọn mở hoặc đóng ngoặc
  if (phim === "()") {
    const mo = bieuThuc.split("(").length - 1;
    const dong = bieuThuc.split(")").length - 1;
    if (sauSo && mo > dong) phim = ")";
    else phim = sauSo ? "*(" : "(";
  } else if (/^[-+*/]$/.test(phim)) {
    if (!sauSo) {
      if (phim === "-" && (bieuThuc === "" || cuoi === "(")) {
        // cho phép số âm
      } else if (/[-+*/]/.test(cuoi) && /[\d.%)]/.test(bieuThuc.slice(-2, -1))) {
        bieuThuc = bieuThuc.slice(0, -1); // đổi phép tính vừa bấm
      } else {
        return;
      }
    }
  } else if (phim === "%") {
    if (!sauSo) return;
  } else if (phim === ".") {
    const soCuoi = bieuThuc.match(/[\d.]*$/)[0];
    if (soCuoi.includes(".")) return;
    if (cuoi === ")" || cuoi === "%") phim = "*0.";
    else if (soCuoi === "") phim = "0.";
  } else if (cuoi === ")" || cuoi === "%") {
    phim = "*" + phim;
  }

  bieuThuc += phim;
  hienThi();
}

// Bấm chuột
document.getElementById("ban-phim").addEventListener("click", (e) => {
  const nut = e.target.closest("button");
  if (nut) bamPhim(nut.dataset.key);
});

// Bàn phím máy tính
document.addEventListener("keydown", (e) => {
  let phim = e.key;
  if (phim === "Enter") phim = "=";
  if (phim === "Escape" || phim === "c") phim = "C";
  if (phim === "(" || phim === ")") phim = "()";

  if (/^([0-9.+\-*/%=C]|\(\))$/.test(phim)) {
    e.preventDefault();
    bamPhim(phim);
  }
});
