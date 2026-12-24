# Bài 29: Bảng dữ liệu sinh viên & Phân trang

## Description

Giao diện quản trị **“Bảng kết quả học tập”** của Học kỳ 2 – 2026 xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)**, kết hợp bảng dữ liệu đáp ứng (`.table-responsive`), đầu bảng chế độ tối (`<thead data-bs-theme="dark">`), huy hiệu trạng thái ngữ cảnh (`.badge.theme-success`, `.badge.theme-warning`, `.badge.badge-lg.theme-primary`) và phân trang tương tác 3 trang bằng JavaScript an toàn.

### Kỹ thuật chính

- **Bảng dữ liệu đáp ứng Bootstrap 6:** `.table-responsive > table.table.table-striped.table-hover.align-middle` với 6 cột chuẩn (`scope="col"`) và 5 bản ghi sinh viên mặc định đúng đặc tả ở Trang 1.
- **Hệ thống Huy hiệu `theme-*` mới:** Sử dụng `.badge.theme-success` (*Đạt*), `.badge.theme-warning` (*Thi lại*) và `.badge.badge-lg.theme-primary` (*Học kỳ 2 - 2026*) tự động cân bằng độ tương phản chữ.
- **Phân trang động nhiều trang & Trợ năng:** Kết xuất an toàn dữ liệu 3 trang (15 sinh viên) bằng DOM API (`createElement`/`textContent`, không dùng `innerHTML`), cập nhật `.active`, `aria-current="page"`, `.disabled` trên *Trước*/*Sau*, hỗ trợ phím `ArrowLeft`/`ArrowRight`, vùng thông báo `aria-live="polite"` và đồng bộ `data-bs-theme`.

## Project Structure

Dự án tĩnh một trang nên giữ cấu trúc gọn trực tiếp theo chuẩn môn học mà không cần tách thư mục `components/`.

```text
ex29/
├── index.html                  # Bảng kết quả học tập, huy hiệu trạng thái, phân trang & footer
├── css/
│   └── style.css               # Biến CSS :root, focus-visible, dark mode & reduced motion
├── js/
│   └── script.js               # Kết xuất dữ liệu 3 trang, phím mũi tên & đồng bộ theme
├── screenshots/
│   └── ex29.png                # Ảnh chụp giao diện thực tế
└── README.md
```

## Installation

1. Clone repository về máy:
   ```bash
   git clone https://github.com/peterduckk7/cse122-2551261005.git
   cd cse122-2551261005
   ```
2. Khởi chạy qua **Live Server** (VS Code) để nạp đầy đủ ES Module và Bootstrap 6 từ CDN.

## Usage

1. Mở `ex29/index.html` qua **Live Server**.
2. Di chuột qua các hàng dữ liệu để kiểm tra hiệu ứng `.table-hover`, hoặc thu hẹp cửa sổ xuống `375px` để kiểm tra thanh cuộn ngang của `.table-responsive`.
3. Bấm vào các trang `1`, `2`, `3`, nút `Trước` / `Sau` hoặc dùng phím mũi tên trái/phải để xem danh sách sinh viên từng trang.

## Code Example

```javascript
function buildStudentRow(student) {
  const row = document.createElement("tr");
  for (const value of [String(student.order), student.id, student.name, student.className, student.gpa]) {
    const cell = document.createElement("td");
    cell.textContent = value;
    row.append(cell);
  }
  return row;
}
```

## Screenshot

![Giao diện Bài 29 - Bảng kết quả học tập & Phân trang](screenshots/ex29.png)

## Author / Contact

- **Họ và tên:** Đinh Văn Đức
- **Mã sinh viên:** 2551261005
- **Email:** dinhvanduc1812@gmail.com
- **GitHub:** [peterduckk7](https://github.com/peterduckk7)
