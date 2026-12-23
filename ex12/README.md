# Bài 12: Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

## Description

Ứng dụng web tĩnh mô phỏng một **tờ lịch bloc truyền thống** kết hợp biểu mẫu tra cứu theo Ngày – Tháng – Năm, được xây dựng bằng HTML5 ngữ nghĩa, CSS3 hiện đại và JavaScript thuần.

### Tính năng chính

- **Hiển thị tờ lịch bloc**: Trình bày 4 dòng căn giữa gồm Năm (`#C62828`), Tháng (`#1565C0`), Số ngày cỡ lớn nổi bật (`52px`, `#C62828`) và Thứ trong tuần (`#1565C0`).
- **Tự động tính thứ chính xác**: Sử dụng `new Date(year, monthIndex, day)` (kết hợp `setFullYear` cho năm nhỏ hơn 100) và `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })`.
- **Lời chào theo thời gian thực**: Lấy giờ hiện tại từ `new Date().getHours()` để hiển thị `"Chào buổi sáng!"` (trước 12h), `"Chào buổi chiều!"` (12h–17h) hoặc `"Chào buổi tối!"` (từ 18h trở đi).
- **Cập nhật không tải lại trang & kiểm tra ngày hợp lệ**: Chặn tải lại trang bằng `event.preventDefault()`, đồng thời phát hiện các ngày không tồn tại trên lịch dương (ví dụ `31/2/2026`, `29/2/2025`) và hiển thị thông báo lỗi trực tiếp hỗ trợ trình đọc màn hình (`role="alert"`, `aria-invalid`).
- **Hỗ trợ Dark Mode & Responsive**: Sử dụng CSS Variables trong `:root`, `color-scheme: light dark`, `@media (prefers-color-scheme: dark)` kết hợp nút chuyển chế độ Sáng/Tối thủ công và bố cục đáp ứng trên màn hình nhỏ.

## Project Structure

```text
ex12/
├── index.html                  # Cấu trúc HTML5 ngữ nghĩa (h1 -> h2, ARIA)
├── css/
│   └── style.css               # CSS variables, layout lịch bloc, responsive & dark mode
├── js/
│   └── script.js               # Tính thứ, lời chào theo buổi, validate ngày & dark mode
├── images/
│   └── background-pattern.gif  # Ảnh nền họa tiết lặp
├── screenshots/
│   └── ex12.png                # Ảnh chụp giao diện kết quả
└── README.md                   # Tài liệu hướng dẫn Bài 12
```

## Usage

1. Clone repository về máy:
   ```bash
   git clone https://github.com/peterduckk7/cse122-2551261005.git
   cd cse122-2551261005
   ```
2. Mở tệp `ex12/index.html` trực tiếp bằng trình duyệt (Chrome, Edge, Firefox, Safari) hoặc mở bằng tiện ích **Live Server** trong VS Code.
3. Nhập **Ngày**, **Tháng**, **Năm** vào biểu mẫu bên dưới và bấm **In lịch** để cập nhật tờ lịch ngay lập tức.
4. Bấm nút **Tối / Sáng** ở góc trên bên phải nếu muốn chuyển đổi thủ công giữa giao diện sáng và tối.

## Code Example

```javascript
const weekdayFormatter = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });
const date = new Date(2026, 11, 24); // Tháng tính từ 0 (11 = Tháng 12)
console.log(weekdayFormatter.format(date)); // "Thứ Năm"
```

## Screenshot

![Giao diện Bài 12 - Ứng dụng In lịch tờ](screenshots/ex12.png)

## Author / Contact

- **Họ và tên:** Đinh Văn Đức
- **Mã sinh viên:** 2551261005
- **Email:** dinhvanduc1812@gmail.com
- **GitHub:** [peterduckk7](https://github.com/peterduckk7)
