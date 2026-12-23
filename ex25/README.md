# Bài 25: Trang du lịch với Navbar & Grid

## Description

Trang chủ giới thiệu các điểm đến du lịch Việt Nam của **CSE.TLU Travel** xây dựng trên **Bootstrap 6 (`6.0.0-alpha.2`)**, kết hợp thanh điều hướng co giãn bằng `<dialog class="drawer drawer-end">`, khối mở đầu Hero Banner và lưới 12 cột hiển thị 3 thẻ địa danh đồng chiều cao.

### Kỹ thuật chính

- **Bootstrap 6 Navbar & Drawer:** `<nav class="navbar lg:navbar-expand bg-primary" data-bs-theme="dark">` tự hiển thị menu ngang từ `>= 1024px` và thu vào nút hamburger mở Drawer trượt từ bên phải trên màn hình nhỏ (nạp JS dạng ES module `type="module"`).
- **Khối Hero & Lưới 12 cột tiền tố Breakpoint:** Khối Hero dùng tiện ích thang 0–12 mới (`.p-7.mb-7.bg-white.rounded-5.shadow-sm`, `h1.fs-3xl.fw-bold`) và lưới 3 địa danh (`.row.g-7` + `.md:col-4`) với thẻ `.card.h-100.shadow-sm` và ảnh `.card-img-top` cao đồng đều `180px` (`object-fit: cover`).
- **Tối ưu CSS & Trợ năng:** Khai báo biến CSS trong `:root`, không dùng `!important`, bổ sung `alt`/`width`/`height`/`loading="lazy"`, hỗ trợ `prefers-color-scheme: dark` và `prefers-reduced-motion`.

## Project Structure

Dự án tĩnh một trang nên giữ cấu trúc gọn theo chuẩn môn học mà không cần tách thư mục `components/`.

```text
ex25/
├── index.html                  # Giao diện Bootstrap 6 (Navbar Drawer, Hero, Grid 3 Card, Footer)
├── css/
│   └── style.css               # Biến CSS, chiều cao đồng nhất .card-img-top & dark mode
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 3-thac-ban-gioc.jpg
│   └── 4-fansipan.jpg
└── README.md
```

## Installation

1. Clone repository về máy:
   ```bash
   git clone https://github.com/peterduckk7/cse122-2551261005.git
   cd cse122-2551261005
   ```
2. Đảm bảo máy có kết nối Internet để trình duyệt nạp CSS và ES Module JS của `bootstrap@6.0.0-alpha.2` từ jsDelivr CDN.

## Usage

1. Mở tệp `ex25/index.html` bằng **Live Server** (VS Code) hoặc trực tiếp trên trình duyệt hiện đại.
2. Thu hẹp cửa sổ dưới `1024px` và bấm biểu tượng menu góc phải để mở ngăn kéo `<dialog class="drawer">`.

## Code Example

```html
<nav class="navbar lg:navbar-expand bg-primary" data-bs-theme="dark">
  <div class="container">
    <a class="navbar-brand fw-bold" href="#">CSE.TLU Travel</a>
    <button class="btn-icon navbar-toggler" type="button" data-bs-toggle="drawer" data-bs-target="#menu">
      <span class="navbar-toggler-icon"></span>
    </button>
  </div>
</nav>
```

## Author / Contact

- **Họ và tên:** Đinh Văn Đức
- **Mã sinh viên:** 2551261005
- **Email:** dinhvanduc1812@gmail.com
- **GitHub:** [peterduckk7](https://github.com/peterduckk7)
