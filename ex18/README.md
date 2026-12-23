# Bài 18: Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột

## Description

Trang bài viết ẩm thực **“Bông điên điển – Món ngon mùa nước nổi”** kết hợp hộp chuyên đề **“Hương vị miền Nam”** sử dụng HTML5 ngữ nghĩa và các kỹ thuật bố cục CSS3 hiện đại.

### Kỹ thuật chính

- **Tiêu đề 2 dòng nổi bật:** Dùng `<h1>` kết hợp `<span>` (`display: block; font-size: 0.6em; font-weight: 400`) cùng tông màu cam đậm `#E65100`.
- **Bố cục bài báo 2 cột (`2fr 1fr`):** Sử dụng CSS Grid `grid-template-columns: 2fr 1fr; gap: 24px;` với 2 đoạn nội dung bên trái và ảnh minh họa `images/Diendien.jpg` bo góc `8px` bên phải.
- **Chữ cái đầu rơi (Drop Cap):** Áp dụng `p:first-of-type::first-letter` phóng to `3rem` màu `#E65100` chỉ riêng cho đoạn văn đầu tiên.
- **Hộp phụ `<aside>` danh sách 2 cột:** Viền xanh lá `2px solid #2E7D32`, nền `#F4FBF4`, tiêu đề xanh in nghiêng và danh sách 7 đặc sản chia 2 cột bằng `columns: 2` (`break-inside: avoid`).
- **CSS Variables, Responsive & Dark Mode:** Khai báo tập trung biến màu trong `:root`, hỗ trợ `prefers-color-scheme: dark`, `light-dark()` và tự động gộp 1 cột trên màn hình nhỏ.

## Project Structure

```text
ex18/
├── index.html                  # Cấu trúc HTML5 ngữ nghĩa (h1 -> h2)
├── css/
│   └── style.css               # CSS variables, Grid 2fr 1fr, drop cap, columns: 2 & dark mode
├── images/
│   └── Diendien.jpg            # Ảnh minh họa hoa bông điên điển mùa nước nổi
├── screenshots/
│   └── ex18.png                # Ảnh chụp giao diện kết quả
└── README.md
```

## Usage

1. Clone repository về máy:
   ```bash
   git clone https://github.com/peterduckk7/cse122-2551261005.git
   cd cse122-2551261005
   ```
2. Mở tệp `ex18/index.html` trực tiếp bằng trình duyệt hoặc qua **Live Server** trong VS Code.

## Screenshot

![Giao diện Bài 18 - Bông điên điển & Hương vị miền Nam](screenshots/ex18.png)

## Author / Contact

- **Họ và tên:** Đinh Văn Đức
- **Mã sinh viên:** 2551261005
- **Email:** dinhvanduc1812@gmail.com
- **GitHub:** [peterduckk7](https://github.com/peterduckk7)
