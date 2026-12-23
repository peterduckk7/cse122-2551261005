# Bài 21: Bố cục cổng thông tin 4 vùng với CSS Grid Areas

## Description

Trang cổng thông tin **“Hệ thống bài tập Lập trình Web”** xây dựng bằng **CSS Grid Areas** 4 vùng rõ rệt (`banner`, `menu`, `main`, `qc`), thay thế hoàn toàn thẻ `<frameset>` lỗi thời và tự động xếp chồng về 1 cột trên thiết bị di động.

### Kỹ thuật chính

- **Bản đồ vùng CSS Grid:** `grid-template-areas: "banner banner banner" "menu main qc"` với cột menu trái `200px`, vùng nội dung chính linh hoạt `1fr` và cột quảng cáo bên phải.
- **Vùng Banner & Menu chuyển sắc:** Banner nền đỏ `#C62828` kết hợp `images/Nen_banner.jpg` và `LogoTT.gif`; menu dọc nền `linear-gradient(180deg, #C62828, #8E0000)` gồm đủ 4 chuyên đề.
- **Responsive, Dark Mode & Trợ năng:** Tự gộp 1 cột ở `@media (max-width: 768px)`, khai báo biến màu trong `:root` (không dùng `!important`), hỗ trợ `prefers-color-scheme: dark` và `prefers-reduced-motion`.

## Project Structure

Dự án tĩnh một trang nên tổ chức gọn trực tiếp theo chuẩn môn học mà không cần tách thư mục `components/`.

```text
ex21/
├── index.html                  # Cấu trúc HTML5 ngữ nghĩa (header, nav, main, aside)
├── css/
│   └── style.css               # CSS variables, Grid Areas 4 vùng, responsive & dark mode
├── images/
│   ├── LogoTT.gif
│   ├── Nen_banner.jpg
│   ├── Qcao01.gif
│   └── Qcao02.gif
├── screenshots/
│   └── ex21.png                # Ảnh chụp giao diện kết quả
└── README.md
```

## Installation

Dự án sử dụng thuần HTML5 và CSS3, không yêu cầu cài đặt thư viện ngoài.

1. Clone repository về máy:
   ```bash
   git clone https://github.com/peterduckk7/cse122-2551261005.git
   cd cse122-2551261005
   ```
2. Mở thư mục dự án bằng Visual Studio Code.

## Usage

1. Mở trực tiếp tệp `ex21/index.html` bằng trình duyệt hoặc chạy qua tiện ích **Live Server**.
2. Thu hẹp cửa sổ trình duyệt xuống dưới `768px` để kiểm tra bố cục 4 vùng tự động gộp về 1 cột dọc.

## Code Example

```css
.portal-layout {
  display: grid;
  grid-template-columns: 200px 1fr 196px;
  grid-template-areas:
    "banner banner banner"
    "menu   main   qc";
}
```

## Screenshot

![Giao diện Bài 21 - Cổng thông tin 4 vùng CSS Grid Areas](screenshots/ex21.png)

## Author / Contact

- **Họ và tên:** Đinh Văn Đức
- **Mã sinh viên:** 2551261005
- **Email:** dinhvanduc1812@gmail.com
- **GitHub:** [peterduckk7](https://github.com/peterduckk7)
