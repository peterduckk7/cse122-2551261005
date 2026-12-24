# Bài 28: Trình chiếu ảnh Carousel & Tabs

## Description

Trang giới thiệu hành trình du lịch **“Khám phá điểm đến”** xây dựng trên **Bootstrap 6 (`6.0.0-alpha.2`)**, kết hợp bộ trình chiếu ảnh **Carousel** (`#trinh`, dựng trên CSS `scroll-snap` kèm điều khiển phủ `.carousel-overlay-controls`), thanh chuyển đổi 3 thẻ thông tin **Nav Pills / Tab Content** (*Giới thiệu*, *Lịch trình*, *Chi phí*) và JavaScript tăng cường trợ năng.

### Kỹ thuật chính

- **Bootstrap 6 Overlay Carousel (`div#trinh`):** Gồm 3 slide ảnh cao `360px` (`object-fit: cover`, slide đầu tối ưu LCP với `fetchpriority="high"`), hộp chú thích bán trong suốt `.bg-black.bg-opacity-50` và cụm điều khiển phủ `.carousel-overlay-controls` (nút Trước, 3 chấm `.carousel-indicators`, nút Tiếp).
- **Nav Pills & Tab Content:** Bọc `ul.nav.nav-pills` trong `div.d-flex.justify-content-center.mt-9`, sử dụng `data-bs-toggle="tab"` chuyển đổi mượt giữa 3 khung `#t1`, `#t2`, `#t3`.
- **Tăng cường JavaScript & Trợ năng:** Hỗ trợ phím mũi tên trái/phải khi focus trong `#trinh`, thông báo tên địa danh qua vùng `aria-live="polite"` khi đổi slide, lưu tab đang chọn trong `sessionStorage` và tự đồng bộ `data-bs-theme` theo giao diện hệ thống.
- **CSS Variables, Responsive & Reduced Motion:** Khai báo tập trung kích thước, màu và biến thời lượng `--duration-*` trong `:root` (0 `!important`), thu gọn chiều cao slide trên di động, hỗ trợ `:focus-visible` và `prefers-reduced-motion`.

## Project Structure

Dự án tĩnh một trang nên giữ cấu trúc gọn theo chuẩn môn học mà không cần tách thư mục `components/`.

```text
ex28/
├── index.html                  # Giao diện Bootstrap 6 Carousel (#trinh), 3 Nav Pills & Footer
├── css/
│   └── style.css               # Biến CSS :root, max-width 900px, focus-visible & dark mode
├── js/
│   └── script.js               # Phím tắt Carousel, thông báo aria-live, lưu tab & đồng bộ theme
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   └── 3-thac-ban-gioc.jpg
├── screenshots/
│   └── ex28.png                # Ảnh chụp giao diện thực tế
└── README.md
```

## Installation

1. Clone repository về máy:
   ```bash
   git clone https://github.com/peterduckk7/cse122-2551261005.git
   cd cse122-2551261005
   ```
2. Đảm bảo kết nối Internet để nạp CSS và ES Module JS của `bootstrap@6.0.0-alpha.2` từ jsDelivr CDN.

## Usage

1. Mở `ex28/index.html` qua **Live Server** (VS Code) hoặc trình duyệt hiện đại.
2. Dùng nút mũi tên, chấm chỉ mục hoặc phím `ArrowLeft` / `ArrowRight` trên Carousel để chuyển giữa 3 danh thắng.
3. Bấm vào các nút **Giới thiệu**, **Lịch trình**, **Chi phí** bên dưới để chuyển nội dung tab tương ứng.

## Code Example

```javascript
carouselEl.addEventListener("slid.bs.carousel", updateLiveSlideStatus);
document.documentElement.setAttribute(
  "data-bs-theme",
  darkMediaQuery.matches ? "dark" : "light"
);
```

## Screenshot

![Giao diện Bài 28 - Trình chiếu ảnh Carousel & Tabs](screenshots/ex28.png)

## Author / Contact

- **Họ và tên:** Đinh Văn Đức
- **Mã sinh viên:** 2551261005
- **Email:** dinhvanduc1812@gmail.com
- **GitHub:** [peterduckk7](https://github.com/peterduckk7)
