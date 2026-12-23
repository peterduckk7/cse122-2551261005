# Bài 19: Trang địa danh “Mũi Né – Huyền bí và quyến rũ”

## Description

Trang giới thiệu địa danh **“Mũi Né – Huyền bí và quyến rũ”** với bố cục 2 cột ảnh trái – chữ phải, hiệu ứng bóng đổ kép cho tiêu đề vàng đồng và khung mô tả viền nét đứt nổi bật bằng HTML5 & CSS3.

### Kỹ thuật chính

- **Bố cục 2 cột (`300px 1fr`):** Cột trái `300px` hiển thị ảnh `images/muine.jpg` bo góc `8px` có `box-shadow`; cột phải `1fr` trình bày tiêu đề và khung nội dung.
- **Tiêu đề vàng đồng đổ bóng kép:** Màu `#C9A227`, cỡ `28px`, hiệu ứng `text-shadow` 2 lớp tạo chiều sâu nổi khối.
- **Khung mô tả viền nét đứt & từ khóa địa danh:** Viền `2px dashed #E07B00`, bo góc `8px`, gồm 2 đoạn văn giới thiệu đầy đủ với 2 từ khóa địa danh **Phan Thiết** và **Hòn Rơm** được nhấn mạnh bằng `<strong class="highlight-place">`.
- **CSS Variables, Responsive & Dark Mode:** Quản lý toàn bộ bảng màu qua `:root`, hỗ trợ `prefers-color-scheme: dark`, `light-dark()` và tự chuyển thành bố cục 1 cột trên màn hình nhỏ (`<= 720px`).

## Project Structure

```text
ex19/
├── index.html                  # Cấu trúc HTML5 ngữ nghĩa (h1 -> h2)
├── css/
│   └── style.css               # CSS variables, Grid 300px 1fr, text-shadow, dashed border & dark mode
├── images/
│   └── muine.jpg               # Ảnh đồi cát Mũi Né, Phan Thiết
├── screenshots/
│   └── ex19.png                # Ảnh chụp giao diện kết quả
└── README.md
```

## Usage

1. Clone repository về máy:
   ```bash
   git clone https://github.com/peterduckk7/cse122-2551261005.git
   cd cse122-2551261005
   ```
2. Mở tệp `ex19/index.html` trực tiếp bằng trình duyệt hoặc qua **Live Server** trong VS Code.

## Screenshot

![Giao diện Bài 19 - Mũi Né Huyền bí và quyến rũ](screenshots/ex19.png)

## Author / Contact

- **Họ và tên:** Đinh Văn Đức
- **Mã sinh viên:** 2551261005
- **Email:** dinhvanduc1812@gmail.com
- **GitHub:** [peterduckk7](https://github.com/peterduckk7)
