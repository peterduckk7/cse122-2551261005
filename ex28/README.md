# Bài 28: Trình chiếu ảnh Carousel & Tabs

## Description

Trang giới thiệu hành trình du lịch **“Khám phá điểm đến”** xây dựng trên **Bootstrap 6 (`6.0.0-alpha.2`)**, kết hợp bộ trình chiếu ảnh **Carousel** (`#trinh`, dựng trên CSS `scroll-snap` kèm điều khiển phủ `.carousel-overlay-controls`) và thanh chuyển đổi 3 thẻ thông tin **Nav Pills / Tab Content** (*Giới thiệu*, *Lịch trình*, *Chi phí*).

### Kỹ thuật chính

- **Bootstrap 6 Overlay Carousel (`div#trinh`):** Gồm 3 slide ảnh cao `360px` (`object-fit: cover`), hộp chú thích bán trong suốt `.bg-black.bg-opacity-50` tự dựng bằng lớp tiện ích và cụm điều khiển phủ `.carousel-overlay-controls` (nút Trước, 3 chấm `.carousel-indicators`, nút Tiếp).
- **Nav Pills & Tab Content:** Bọc `ul.nav.nav-pills` trong `div.d-flex.justify-content-center.mt-9`, sử dụng `data-bs-toggle="tab"` chuyển đổi mượt giữa 3 khung `#t1`, `#t2`, `#t3`.
- **CSS Variables, Responsive & Dark Mode:** Giới hạn `.container { max-width: 900px; }` qua biến `:root` (không dùng `!important`), thu gọn chiều cao slide trên màn hình di động, hỗ trợ `prefers-color-scheme: dark` và `prefers-reduced-motion`.

## Project Structure

Dự án tĩnh một trang nên giữ cấu trúc gọn theo chuẩn môn học mà không cần tách thư mục `components/`.

```text
ex28/
├── index.html                  # Giao diện Bootstrap 6 Carousel (#trinh) & 3 Nav Pills Tabs
├── css/
│   └── style.css               # Biến CSS :root, max-width 900px, ảnh cao 360px & dark mode
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   └── 3-thac-ban-gioc.jpg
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
2. Dùng nút mũi tên trái/phải hoặc các chấm chỉ mục trên Carousel để chuyển giữa 3 danh thắng.
3. Bấm vào các nút **Giới thiệu**, **Lịch trình**, **Chi phí** bên dưới để chuyển nội dung tab tương ứng.

## Code Example

```html
<div class="d-flex justify-content-center mt-9">
  <ul class="nav nav-pills" role="tablist">
    <li class="nav-item" role="presentation">
      <button class="nav-link active" data-bs-toggle="tab" data-bs-target="#t1" type="button" role="tab">
        Giới thiệu
      </button>
    </li>
  </ul>
</div>
```

## Author / Contact

- **Họ và tên:** Đinh Văn Đức
- **Mã sinh viên:** 2551261005
- **Email:** dinhvanduc1812@gmail.com
- **GitHub:** [peterduckk7](https://github.com/peterduckk7)
