# Bài 14: Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam”

## Description

Trang chuyên đề giới thiệu **6 kỳ quan thiên nhiên Việt Nam** (Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long, Động Phong Nha), kết xuất động từ mảng dữ liệu đối tượng JavaScript kết hợp lưới CSS Grid 3 cột × 2 hàng.

### Tính năng chính

- **Dải tiêu đề & dẫn nhập nổi bật:** Header xanh lá đậm (`#2E7D32`) với chữ vàng (`#FFEB3B`) căn giữa và đoạn dẫn nhập in nghiêng màu xanh đậm (`#1B5E20`) có đường kẻ phân cách.
- **Kết xuất thẻ động bằng JavaScript:** Tạo 6 thẻ `<article>` an toàn từ mảng `WONDERS` (không dùng `innerHTML`), hiển thị ảnh tỉ lệ chuẩn (`height: 150px; object-fit: cover; border-bottom: 3px solid #2E7D32`), kèm thuộc tính `alt`, `width`, `height`, `loading="lazy"`.
- **Responsive & Dark Mode:** Lưới tự chuyển 3 cột → 2 cột → 1 cột trên tablet/di động; hỗ trợ `prefers-color-scheme: dark`, `light-dark()` và nút chuyển Sáng/Tối thủ công.

## Project Structure

```text
ex14/
├── index.html                  # Cấu trúc HTML5 ngữ nghĩa (h1 -> h2 -> h3)
├── css/
│   └── style.css               # CSS variables, CSS Grid 3 cột, responsive & dark mode
├── js/
│   └── script.js               # Mảng dữ liệu 6 kỳ quan, kết xuất DOM & chuyển giao diện
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
├── screenshots/
│   └── ex14.png                # Ảnh chụp giao diện kết quả
└── README.md
```

## Usage

1. Clone repository về máy:
   ```bash
   git clone https://github.com/peterduckk7/cse122-2551261005.git
   cd cse122-2551261005
   ```
2. Mở tệp `ex14/index.html` trực tiếp bằng trình duyệt hoặc qua **Live Server** trong VS Code.
3. Bấm nút **Tối / Sáng** ở góc trên bên phải nếu muốn chuyển đổi giao diện.

## Screenshot

![Giao diện Bài 14 - 6 Kỳ quan thiên nhiên Việt Nam](screenshots/ex14.png)

## Author / Contact

- **Họ và tên:** Đinh Văn Đức
- **Mã sinh viên:** 2551261005
- **Email:** dinhvanduc1812@gmail.com
- **GitHub:** [peterduckk7](https://github.com/peterduckk7)
