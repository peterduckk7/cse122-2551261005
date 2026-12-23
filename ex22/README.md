# Bài 22: Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

## Description

Ứng dụng minh họa cơ chế chuyển đổi **Dark / Light Theme** hiện đại bằng hệ thống biến màu CSS Custom Properties khai báo trong `:root`, ghi đè qua lớp `.toi` trên `<body>`, kết hợp nút gạt hình viên thuốc (`64px × 32px`), hiệu ứng `transition` mượt mà và lưu trạng thái vào `localStorage`.

### Kỹ thuật chính

- **Hệ thống biến màu chuẩn đặc tả:** Chế độ Sáng (`:root`: `#ffffff`, `#0f172a`, `#f1f5f9`, `#e2e8f0`, `#2563eb`) và Chế độ Tối (`body.toi`: `#0f172a`, `#e2e8f0`, `#1e293b`, `#334155`, `#60a5fa`).
- **Nút gạt Toggle Switch (`64px × 32px`):** Sử dụng `<button role="switch" aria-checked="...">` hỗ trợ đầy đủ bàn phím, trình đọc màn hình và dòng thông báo `aria-live="polite"`.
- **Chuyển màu mượt & Reduced Motion:** Kết hợp `transition` êm trên nền, chữ, viền và tắt chuyển động khi người dùng bật `prefers-reduced-motion: reduce`.

## Project Structure

Dự án tĩnh một trang nên giữ cấu trúc tách bạch HTML, CSS và JavaScript thuần mà không cần tách thư mục `components/`.

```text
ex22/
├── index.html                  # Cấu trúc HTML5 ngữ nghĩa (h1 -> h2 -> h3) & nút switch
├── css/
│   └── style.css               # Biến CSS :root / body.toi, pill switch & transition
├── js/
│   └── script.js               # Bật/tắt chế độ Tối/Sáng, đồng bộ ARIA & localStorage
├── screenshots/
│   └── ex22.png                # Ảnh chụp giao diện kết quả
└── README.md
```

## Installation

1. Clone repository về máy:
   ```bash
   git clone https://github.com/peterduckk7/cse122-2551261005.git
   cd cse122-2551261005
   ```
2. Mở thư mục dự án trong Visual Studio Code (không cần cài đặt thêm gói phụ thuộc).

## Usage

1. Mở tệp `ex22/index.html` bằng trình duyệt hoặc qua **Live Server**.
2. Bấm vào nút gạt ở góc trên bên phải (hoặc nhấn `Tab` rồi `Space`/`Enter`) để chuyển đổi mượt giữa giao diện Sáng và Tối.

## Code Example

```javascript
function applyDarkMode(isDark) {
  document.body.classList.toggle("toi", isDark);
  themeSwitch.setAttribute("aria-checked", String(isDark));
}
```

## Screenshot

![Giao diện Bài 22 - Chuyển đổi giao diện Sáng / Tối](screenshots/ex22.png)

## Author / Contact

- **Họ và tên:** Đinh Văn Đức
- **Mã sinh viên:** 2551261005
- **Email:** dinhvanduc1812@gmail.com
- **GitHub:** [peterduckk7](https://github.com/peterduckk7)
