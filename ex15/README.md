# Bài 15: Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

## Description

Ứng dụng **Máy tính bỏ túi (Calculator)** mô phỏng bàn phím lưới 4 cột × 5 hàng, màn hình 2 dòng hiển thị biểu thức và kết quả cỡ lớn `34px`, sử dụng bộ phân tích biểu thức toán học đệ quy an toàn (không dùng `eval()` hay `new Function()`).

### Tính năng chính

- **Giao diện chuẩn đặc tả:** Vỏ `#111827` rộng `320px`, màn hình xanh rêu tối `#022C22` chữ xanh lá sáng `#4ADE80` phông `monospace`; bàn phím lưới `repeat(4, 1fr)` với nút `0` kéo dài 2 cột (`grid-column: span 2`), nhóm nút số `#25313F`, phép tính `#0D6EFD`, xoá `C` `#DC2626` và bằng `=` `#16A34A`.
- **Tính toán an toàn & chính xác:** Hỗ trợ thứ tự ưu tiên phép tính (`×`, `÷` trước `+`, `−`), ngoặc đơn thông minh `( )`, phần trăm `%`, số thập phân, xử lý sai số dấu phẩy động và báo lỗi rõ ràng khi chia cho `0`.
- **Hỗ trợ bàn phím & Dark Mode:** Nhận trực tiếp các phím `0–9`, `.`, `+`, `-`, `*`, `/`, `%`, `(`, `)`, `Enter`, `Backspace`, `Escape`/`C`; hỗ trợ `prefers-color-scheme` và nút chuyển giao diện Sáng/Tối.

## Project Structure

```text
ex15/
├── index.html                  # Cấu trúc HTML5 ngữ nghĩa (h1 -> h2, ARIA)
├── css/
│   └── style.css               # CSS variables, Grid 4x5, responsive & dark mode
├── js/
│   └── script.js               # Bộ phân tích biểu thức an toàn, xử lý phím & dark mode
├── screenshots/
│   └── ex15.png                # Ảnh chụp giao diện kết quả
└── README.md
```

## Usage

1. Clone repository về máy:
   ```bash
   git clone https://github.com/peterduckk7/cse122-2551261005.git
   cd cse122-2551261005
   ```
2. Mở tệp `ex15/index.html` trực tiếp bằng trình duyệt hoặc qua **Live Server** trong VS Code.
3. Nhấn các nút trên màn hình hoặc gõ trực tiếp từ bàn phím (ví dụ `12 + 8 × 3 =` cho kết quả `36`).

## Screenshot

![Giao diện Bài 15 - Máy tính bỏ túi đơn giản](screenshots/ex15.png)

## Author / Contact

- **Họ và tên:** Đinh Văn Đức
- **Mã sinh viên:** 2551261005
- **Email:** dinhvanduc1812@gmail.com
- **GitHub:** [peterduckk7](https://github.com/peterduckk7)
