# Bài 24: Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

## Description

Trang **Bảng giá khoá học** gồm 3 gói dịch vụ (**Starter**, **Pro**, **Team**) xây dựng hoàn toàn bằng **CSS3 thuần** (không dùng Bootstrap), làm nổi bật gói **Pro** ở giữa (`.plan.hot`) và căn thẳng hàng các nút hành động ở đáy thẻ bằng Flexbox dọc.

### Kỹ thuật chính

- **Lưới 3 cột & Thẻ đồng chiều cao:** `grid-template-columns: repeat(3, 1fr)` kết hợp `.plan { display: flex; flex-direction: column; }` và `.plan-features { flex: 1; }` để nút của cả 3 gói luôn nằm thẳng hàng ở đáy.
- **Làm nổi bật gói Pro (`.plan.hot`):** Viền màu chàm `2px solid #4f46e5`, nhấc cao thẻ bằng `transform: translateY(-10px)`, đổ bóng `rgba(79, 70, 229, 0.22)` và nút *“Đăng ký ngay”* nền `#4f46e5` chữ trắng.
- **Responsive, Dark Mode & Reduced Motion:** Ở màn hình hẹp (`<= 768px`), lưới tự chuyển về 1 cột và gỡ bỏ `translateY` trên `.plan.hot`; sử dụng biến CSS `:root` (không dùng `!important`), hỗ trợ `prefers-color-scheme: dark` và `prefers-reduced-motion`.

## Project Structure

Dự án tĩnh một trang sử dụng thuần HTML5 và CSS3 nên giữ cấu trúc gọn mà không cần tách thư mục `components/`.

```text
ex24/
├── index.html                  # Cấu trúc HTML5 ngữ nghĩa (h1 -> h2 -> h3, 3 thẻ gói học)
├── css/
│   └── style.css               # CSS variables, Grid 3 cột, Flexbox thẻ, .plan.hot & dark mode
├── screenshots/
│   └── ex24.png                # Ảnh chụp giao diện kết quả
└── README.md
```

## Installation

1. Clone repository về máy:
   ```bash
   git clone https://github.com/peterduckk7/cse122-2551261005.git
   cd cse122-2551261005
   ```
2. Mở thư mục dự án bằng Visual Studio Code.

## Usage

1. Mở trực tiếp tệp `ex24/index.html` bằng trình duyệt hoặc chạy qua **Live Server**.
2. Thu hẹp chiều ngang trình duyệt xuống `<= 768px` để kiểm tra bố cục tự xếp thành 1 cột cân đối.

## Code Example

```css
.plan.hot {
  border: 2px solid var(--color-indigo);
  transform: translateY(-10px);
  box-shadow: 0 16px 36px rgba(79, 70, 229, 0.22);
}
```

## Screenshot

![Giao diện Bài 24 - Bảng giá khoá học 3 gói](screenshots/ex24.png)

## Author / Contact

- **Họ và tên:** Đinh Văn Đức
- **Mã sinh viên:** 2551261005
- **Email:** dinhvanduc1812@gmail.com
- **GitHub:** [peterduckk7](https://github.com/peterduckk7)
