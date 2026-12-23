# Bài 23: Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

## Description

Trang **Thư viện ảnh — Hiệu ứng Hover** trình bày 6 danh thắng nổi tiếng Việt Nam trên lưới CSS Grid 3 cột × 2 hàng, bo góc `12px`, cắt tràn khung bằng `overflow: hidden`, phóng to mượt mà (`transform: scale(1.12)`) khi rê chuột hoặc focus bàn phím kèm lớp phủ chú thích chuyển sắc ở đáy ảnh.

### Kỹ thuật chính

- **Hiệu ứng Hover Zoom không vỡ khung:** Mỗi thẻ `<figure>` dùng `border-radius: 12px; overflow: hidden;`, thẻ `<img>` cao `180px` (`object-fit: cover`) phóng lên `scale(1.12)` mượt mà nhờ `transition: transform 0.4s ease`.
- **Lớp phủ chú thích chuyển sắc:** `<figcaption>` định vị `position: absolute` ở đáy ảnh với nền `linear-gradient` từ đen mờ sang trong suốt giúp tên địa danh luôn nổi bật, dễ đọc.
- **Responsive, Dark Mode & Trợ năng:** Lưới tự chuyển 3 cột → 2 cột → 1 cột trên màn hình nhỏ; hỗ trợ focus bàn phím (`tabindex="0"`), `loading="lazy"`, `prefers-color-scheme: dark` và `prefers-reduced-motion` (không dùng `!important`).

## Project Structure

Dự án tĩnh một trang nên giữ cấu trúc gọn theo chuẩn môn học mà không cần tách thư mục `components/`.

```text
ex23/
├── index.html                  # Cấu trúc HTML5 ngữ nghĩa (h1 -> h2, figure/figcaption)
├── css/
│   └── style.css               # CSS variables, Grid 3 cột, hover zoom & dark mode
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
├── screenshots/
│   └── ex23.png                # Ảnh chụp giao diện kết quả
└── README.md
```

## Installation

1. Clone repository về máy:
   ```bash
   git clone https://github.com/peterduckk7/cse122-2551261005.git
   cd cse122-2551261005
   ```
2. Mở thư mục dự án trong Visual Studio Code.

## Usage

1. Mở trực tiếp `ex23/index.html` bằng trình duyệt hoặc chạy qua **Live Server**.
2. Rê chuột (hoặc nhấn phím `Tab`) qua từng bức ảnh để quan sát hiệu ứng phóng to mượt mà trong khung bo góc.

## Code Example

```css
.gallery-item:hover .gallery-image,
.gallery-item:focus-visible .gallery-image {
  transform: scale(1.12);
}
```

## Screenshot

![Giao diện Bài 23 - Thư viện ảnh Hover Zoom](screenshots/ex23.png)

## Author / Contact

- **Họ và tên:** Đinh Văn Đức
- **Mã sinh viên:** 2551261005
- **Email:** dinhvanduc1812@gmail.com
- **GitHub:** [peterduckk7](https://github.com/peterduckk7)
