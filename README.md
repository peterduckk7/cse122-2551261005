# CSE122 — Bài tập Phát triển Ứng dụng Web Cơ bản

## Description

Kho lưu trữ mã nguồn trọn bộ **30 bài tập thực hành** môn **Phát triển ứng dụng Web cơ bản (CSE122)**. Mỗi bài tập được tổ chức thành một thư mục độc lập `exNN/` với cấu trúc tách bạch HTML (`index.html`), CSS (`css/style.css`), JavaScript (`js/script.js`) và tài nguyên hình ảnh (`images/`).

### Danh sách thư mục bài tập

- **Chương 1 — HTML5 & CSS3 Cơ bản (`ex01/` – `ex11/`):** Các bài tập cấu trúc tài liệu, định dạng văn bản, danh sách, bảng biểu và bố cục cơ bản.
- **Chương 2 — Lập trình Tương tác với JavaScript (`ex12/` – `ex17/`):**
  - `ex12/`: Bài 12 — Ứng dụng In lịch tờ theo Ngày – Tháng – Năm (`Date`, `Intl.DateTimeFormat`, lời chào theo buổi, kiểm tra ngày hợp lệ).
  - `ex13/`: Bài 13 — Đồng hồ điện tử hiển thị giờ thực bằng ảnh số.
  - `ex14/`: Bài 14 — Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam” (Kết xuất thẻ động từ mảng JS & CSS Grid 3×2).
  - `ex15/`: Bài 15 — Ứng dụng Máy tính bỏ túi đơn giản (Grid 4×5, bộ phân tích biểu thức đệ quy an toàn không dùng `eval()`).
  - `ex16/`: Bài 16 — Ứng dụng Quản lý danh sách việc cần làm (To-do List, mảng trạng thái, bộ đếm tự động & `localStorage`).
  - `ex17/`: Bài 17 — Biểu mẫu đăng ký tài khoản có kiểm tra dữ liệu (Form Validation).
- **Chương 3 — CSS3 Hiện đại: Bố cục & Hiệu ứng Nâng cao (`ex18/` – `ex24/`):**
  - `ex18/`: Bài 18 — Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột (Grid `2fr 1fr`, Drop Cap, `<aside>` `columns: 2`).
  - `ex19/`: Bài 19 — Trang địa danh “Mũi Né – Huyền bí và quyến rũ” (Grid `300px 1fr`, `text-shadow` kép, viền nét đứt).
  - `ex20/`: Bài 20 — Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter (13 hiệu ứng Filter/Transform & SVG Wave, `background-clip: text`).
  - `ex21/`: Bài 21 — Bố cục cổng thông tin 4 vùng với CSS Grid Areas (`grid-template-areas` thay thế `<frameset>`).
  - `ex22/`: Bài 22 — Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS (`:root` / `.toi`, pill toggle switch & `transition`).
  - `ex23/`: Bài 23 — Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom (`overflow: hidden`, `scale(1.12)` & lớp phủ gradient).
  - `ex24/`: Bài 24 — Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table CSS thuần, `.plan.hot` & Flexbox đồng chiều cao).
- **Chương 4 — Thiết kế Giao diện Responsive với Bootstrap 6 (`ex25/` – `ex30/`):**
  - `ex25/`: Bài 25 — Trang du lịch CSE.TLU Travel với Navbar Drawer & Grid 12 cột.
  - `ex26/`: Bài 26 — Form đăng ký CLB Lập trình Web (`form.row.g-5`, `data-bs-validate`, thông báo kết quả động).
  - `ex27/`: Bài 27 — Trang sản phẩm du lịch với Card, hộp thoại `<dialog>` & Accordion `<details>`.
  - `ex28/`: Bài 28 — Trình chiếu ảnh Overlay Carousel & Nav Pills / Tabs.
  - `ex29/`: Bài 29 — Bảng dữ liệu sinh viên đáp ứng, Huy hiệu trạng thái & Phân trang.
  - `ex30/`: Bài 30 — Bảng điều khiển quản trị toàn màn hình CSE.TLU Admin Dashboard (Sidebar, 4 KPI Progress Cards & List Group).

## Installation

Dự án sử dụng HTML5, CSS3, JavaScript thuần (và CDN Bootstrap `6.0.0-alpha.2` cho các bài `ex25`–`ex30`), không cần cài đặt gói `npm`.

1. Clone repository về máy:
   ```bash
   git clone https://github.com/peterduckk7/cse122-2551261005.git
   cd cse122-2551261005
   ```
2. Mở thư mục dự án trong Visual Studio Code.

## Usage

Mở trực tiếp tệp `exNN/index.html` của bài muốn xem bằng trình duyệt hoặc chạy qua tiện ích **Live Server** trong VS Code (khuyến nghị dùng Live Server cho các bài `ex25`–`ex30` có nạp ES Module `<script type="module">`). Xem tài liệu chi tiết từng bài trong tệp `exNN/README.md` tương ứng.

## Author / Contact

- **Họ và tên:** Đinh Văn Đức
- **Mã sinh viên:** 2551261005
- **Email:** dinhvanduc1812@gmail.com
- **GitHub:** [https://github.com/peterduckk7/cse122-2551261005](https://github.com/peterduckk7/cse122-2551261005)
