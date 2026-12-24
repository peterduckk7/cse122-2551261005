# Bài 30: Bảng điều khiển quản trị Admin Dashboard

## Description

Giao diện tổng hợp **“Bảng điều khiển quản trị — CSE.TLU Admin”** toàn màn hình khép lại chuỗi 30 bài thực hành Web, xây dựng trên **Bootstrap 6 (`6.0.0-alpha.2`)** với thanh điều hướng dọc bên trái (`Sidebar 230px`), hàng 4 thẻ chỉ số KPI kèm thanh tiến độ `6px` (`Stat Cards & Progress`), danh sách phẳng theo dõi tiến độ 4 chương học (`List Group Flush`) và hộp thoại `<dialog>` tương tác cho nút **+ Thêm bài tập**.

### Kỹ thuật chính

- **Khung toàn màn hình không khe hở:** `.container-fluid.px-0 > .row.g-0.min-vh-100` ghép sát `aside.sidebar.bg-inverse.fg-white.p-5` (`width: 230px`) với khu vực nội dung chính `main.col.p-7`.
- **Hàng 4 thẻ KPI & Thanh tiến độ 6px:** Lưới `.row.g-5.mb-7` với 4 cột `.md:col-3` (*Sinh viên: 128*, *Đã nộp: 96*, *Chưa nộp: 32*, *Điểm TB: 7.8*), mỗi thẻ có `.progress` cao `6px` (`--bs-progress-height: 6px`) kèm đầy đủ thuộc tính ARIA (`role="progressbar"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax`).
- **Tương tác JavaScript & Dialog gốc:** Chuyển trạng thái `.active` giữa các mục trên Sidebar, mở hộp thoại `<dialog id="add-assignment-dialog">` khi bấm **+ Thêm bài tập** để thêm mục tiến độ mới bằng DOM an toàn và đồng bộ `data-bs-theme`.
- **CSS Variables, Responsive, Print & Dark Mode:** Quản lý kích thước/thời lượng qua `:root` (0 `!important` nhờ `@layer` của Bootstrap 6), tự gộp Sidebar 100% trên di động (`< 768px`), hỗ trợ `@media print`, `prefers-color-scheme: dark` và `prefers-reduced-motion`.

## Project Structure

Dự án tĩnh một trang nên giữ cấu trúc gọn theo chuẩn môn học mà không cần tách thư mục `components/`.

```text
ex30/
├── index.html                  # Bố cục Admin Dashboard (Sidebar, 4 KPI Cards, List Group, Dialog)
├── css/
│   └── style.css               # Biến CSS :root, .sidebar 230px, .progress 6px, print & dark mode
├── js/
│   └── script.js               # Điều hướng Sidebar, xử lý form + Thêm bài tập & đồng bộ theme
├── screenshots/
│   └── ex30.png                # Ảnh chụp giao diện thực tế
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

1. Mở `ex30/index.html` qua **Live Server** (VS Code) hoặc trực tiếp trên trình duyệt.
2. Bấm vào các mục trên Sidebar bên trái để chuyển mục đang chọn, hoặc bấm **+ Thêm bài tập** ở góc phải để mở hộp thoại thêm tiến độ chương mới.
3. Thu hẹp cửa sổ xuống dưới `768px` để kiểm tra Sidebar và 4 thẻ KPI tự động xếp chồng 1 cột.

## Code Example

```css
.sidebar {
  width: var(--sidebar-width);
  flex: 0 0 var(--sidebar-width);
}

.progress {
  --bs-progress-height: var(--kpi-progress-height);
  height: var(--kpi-progress-height);
}
```

## Screenshot

![Giao diện Bài 30 - Bảng điều khiển quản trị CSE.TLU Admin](screenshots/ex30.png)

## Author / Contact

- **Họ và tên:** Đinh Văn Đức
- **Mã sinh viên:** 2551261005
- **Email:** dinhvanduc1812@gmail.com
- **GitHub:** [peterduckk7](https://github.com/peterduckk7)
