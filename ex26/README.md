# Bài 26: Form đăng ký CLB Lập trình Web với Bootstrap

## Description

Biểu mẫu **“Đăng ký Câu lạc bộ Lập trình Web”** xây dựng trên **Bootstrap 6 (`6.0.0-alpha.2`)**, sử dụng Card có tiêu đề màu xanh lá, lưới biểu mẫu `.row.g-5` với tiền tố breakpoint `.md:col-6`, cấu trúc trường `.form-field`, danh sách `<select class="form-control">`, radio `.radio`, checkbox `.check`, thuộc tính kiểm tra `data-bs-validate` và hộp thông báo `.alert.theme-success` điều khiển bằng JavaScript.

### Kỹ thuật chính

- **Lưới biểu mẫu Bootstrap 6:** `<form id="frmClb" class="row g-5" data-bs-validate>` đặt trong `.card.club-card.shadow-sm.mx-auto` (`max-width: 720px`) với tiêu đề `.card-header.bg-success.fg-contrast-success.fw-bold.fs-lg`.
- **Kiểm tra sau tương tác (`:user-invalid`):** `data-bs-validate` chỉ tô viền lỗi sau khi người dùng đã tương tác hoặc bấm gửi; JavaScript kiểm tra `checkValidity()` và `reportValidity()` trước khi tạo thông báo kết quả.
- **Tương tác động & Trợ năng:** Chặn tải lại trang bằng `event.preventDefault()`, hiển thị đúng chuỗi *“Đăng ký thành công: Họ tên (Mã SV - Lớp) | Kỹ năng: …”* trong `#ketQua` (`role="alert"`, `aria-live="polite"`) và tự ẩn lại khi bấm **Nhập lại**.

## Project Structure

Dự án tĩnh một trang nên giữ cấu trúc tách bạch HTML, CSS và JavaScript theo chuẩn môn học mà không cần tách thư mục `components/`.

```text
ex26/
├── index.html                  # Biểu mẫu Bootstrap 6 (Card, form.row.g-5, alert#ketQua)
├── css/
│   └── style.css               # Biến CSS :root, .club-card max-width 720px & dark mode
├── js/
│   └── script.js               # Xử lý submit, checkValidity(), hiện/ẩn #ketQua khi reset
└── README.md
```

## Installation

1. Clone repository về máy:
   ```bash
   git clone https://github.com/peterduckk7/cse122-2551261005.git
   cd cse122-2551261005
   ```
2. Đảm bảo kết nối Internet để trình duyệt nạp CSS và ES Module JS của `bootstrap@6.0.0-alpha.2` từ jsDelivr CDN.

## Usage

1. Mở tệp `ex26/index.html` bằng **Live Server** (VS Code) hoặc trực tiếp trên trình duyệt.
2. Nhập **Họ và tên**, **Mã sinh viên**, **Email**, chọn **Lớp** và **Kỹ năng yêu thích**, giữ ô cam kết rồi bấm **Đăng ký ngay** để xem thông báo xác nhận.
3. Bấm **Nhập lại** để xoá dữ liệu biểu mẫu và ẩn hộp thông báo.

## Code Example

```javascript
clubForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!clubForm.checkValidity()) {
    clubForm.reportValidity();
    return;
  }
  resultAlert.textContent = `Đăng ký thành công: ${fullName} (${studentId} - ${selectedClass}) | Kỹ năng: ${skillName}`;
  resultAlert.classList.remove("d-none");
});
```

## Author / Contact

- **Họ và tên:** Đinh Văn Đức
- **Mã sinh viên:** 2551261005
- **Email:** dinhvanduc1812@gmail.com
- **GitHub:** [peterduckk7](https://github.com/peterduckk7)
