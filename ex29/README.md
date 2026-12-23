# Bài 29: Bảng dữ liệu sinh viên & Phân trang

## Description

Giao diện quản trị **“Bảng kết quả học tập”** của Học kỳ 2 – 2026 xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)**, kết hợp bảng dữ liệu đáp ứng (`.table-responsive`), đầu bảng chế độ tối (`<thead data-bs-theme="dark">`), huy hiệu trạng thái ngữ cảnh (`.badge.theme-success`, `.badge.theme-warning`, `.badge.badge-lg.theme-primary`) và thanh phân trang tương tác (`Pagination`).

### Kỹ thuật chính

- **Bảng dữ liệu đáp ứng Bootstrap 6:** `.table-responsive > table.table.table-striped.table-hover.align-middle` với 6 cột chuẩn (`scope="col"`) và 5 bản ghi sinh viên mẫu.
- **Hệ thống Huy hiệu `theme-*` mới:** Sử dụng `.badge.theme-success` (*Đạt*), `.badge.theme-warning` (*Thi lại*) và `.badge.badge-lg.theme-primary` (*Học kỳ 2 - 2026*) tự động cân bằng độ tương phản chữ.
- **Phân trang tương tác & Trợ năng:** Bổ sung module JavaScript cập nhật trạng thái `.active`, `aria-current="page"` và bật/tắt `.disabled` cho nút *Trước* / *Sau* khi người dùng chọn trang `1`, `2`, `3`.

## Project Structure

Dự án tĩnh một trang nên giữ cấu trúc gọn trực tiếp theo chuẩn môn học mà không cần tách thư mục `components/`.

```text
ex29/
├── index.html                  # Bảng kết quả học tập, huy hiệu trạng thái & thanh phân trang
├── css/
│   └── style.css               # Biến CSS :root, khung thẻ bảng, dark mode & reduced motion
├── js/
│   └── script.js               # Xử lý chuyển trang tương tác 1, 2, 3 và Trước / Sau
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
3. Bấm vào các trang `1`, `2`, `3` hoặc `Trước` / `Sau` ở cuối bảng để chuyển trang đang chọn.

## Code Example

```html
<thead data-bs-theme="dark">
  <tr>
    <th scope="col">#</th>
    <th scope="col">Mã SV</th>
    <th scope="col">Họ và tên</th>
    <th scope="col">Lớp</th>
    <th scope="col">Điểm TB</th>
    <th scope="col">Trạng thái</th>
  </tr>
</thead>
```

## Author / Contact

- **Họ và tên:** Đinh Văn Đức
- **Mã sinh viên:** 2551261005
- **Email:** dinhvanduc1812@gmail.com
- **GitHub:** [peterduckk7](https://github.com/peterduckk7)
