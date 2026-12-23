# Bài 16: Ứng dụng Quản lý danh sách việc cần làm (To-do List)

## Description

Ứng dụng **Danh sách việc cần làm (To-do List)** xây dựng bằng HTML5 ngữ nghĩa, CSS3 và JavaScript thuần; quản lý mảng trạng thái công việc, hỗ trợ thêm mới, đánh dấu hoàn thành, xoá công việc, tự động đếm số việc còn lại và lưu bền vững bằng `localStorage`.

### Tính năng chính

- **Giao diện chuẩn đặc tả:** Khung rộng `600px` bo góc `12px`, phần đầu tím đậm `#6D28D9` chữ trắng, thanh nhập liệu dùng `<form>` hỗ trợ cả phím `Enter` và nút **Thêm**, danh sách công việc có viền nét đứt `#EDE9FE` và nút **Xoá** (`#FDE2E2` / `#B91C1C`).
- **Tương tác & bộ đếm tức thì:** Bấm vào ô vuông hoặc tên việc để bật/tắt trạng thái hoàn thành (ô vuông tô tím `#6D28D9`, chữ gạch ngang màu `#9CA3AF`); dòng thống kê chân trang tự động cập nhật `"Còn X việc chưa hoàn thành"`.
- **Kiểm tra dữ liệu & Dark Mode:** Chặn thêm nội dung rỗng với thông báo lỗi trực tiếp (`role="alert"`, `aria-invalid`); hỗ trợ `prefers-color-scheme: dark`, `light-dark()`, nút chuyển Sáng/Tối và bố cục responsive.

## Project Structure

```text
ex16/
├── index.html                  # Cấu trúc HTML5 ngữ nghĩa (h1 -> h2, ARIA)
├── css/
│   └── style.css               # CSS variables, giao diện tím, responsive & dark mode
├── js/
│   └── script.js               # Quản lý mảng công việc, DOM an toàn, localStorage & theme
├── screenshots/
│   └── ex16.png                # Ảnh chụp giao diện kết quả
└── README.md
```

## Usage

1. Clone repository về máy:
   ```bash
   git clone https://github.com/peterduckk7/cse122-2551261005.git
   cd cse122-2551261005
   ```
2. Mở tệp `ex16/index.html` trực tiếp bằng trình duyệt hoặc qua **Live Server** trong VS Code.
3. Nhập tên công việc rồi nhấn **Enter** hoặc bấm **Thêm**; bấm vào mục công việc để đánh dấu hoàn thành hoặc bấm **Xoá** để gỡ khỏi danh sách.

## Screenshot

![Giao diện Bài 16 - Danh sách việc cần làm](screenshots/ex16.png)

## Author / Contact

- **Họ và tên:** Đinh Văn Đức
- **Mã sinh viên:** 2551261005
- **Email:** dinhvanduc1812@gmail.com
- **GitHub:** [peterduckk7](https://github.com/peterduckk7)
