# Bài 20: Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

## Description

Ứng dụng web tương tác nâng cấp bài tập hiệu ứng ảnh từ IE Filter cũ sang chuẩn **CSS3 Filter, Transform và SVG Filter** hiện đại. Người dùng có thể thử nghiệm trực tiếp **13 hiệu ứng ảnh** khác nhau với chuyển động mượt (`transition`), điều khiển bằng chuột hoặc bàn phím.

### Tính năng chính

- **Khung trưng bày trung tâm:** Nền tối `#1C2226`, bo góc `12px`, hiển thị ảnh hoa hồng nền trong suốt (`images/hoahong.gif`) và dòng chữ nghệ thuật in nghiêng *“Special For You”* màu vàng ánh kim chuyển sắc (`linear-gradient` + `background-clip: text`).
- **Thanh điều khiển 13 hiệu ứng:** `Gray` (mặc định `grayscale(1)`), `Xray`, `Invert`, `FlipH` (`scaleX(-1)`), `FlipV` (`scaleY(-1)`), `Glow`, `Shadow`, `Bold Shadow`, `DropShadow`, `Blur`, `Wave` (bộ lọc SVG `<filter id="wave-filter">` dùng `feTurbulence` + `feDisplacementMap`), `Mask` và `Alpha` (`opacity(0.45)`).
- **Tương tác & Trợ năng:** Nút đang chọn sáng xanh `#0D6EFD` (`aria-pressed="true"`), dòng trạng thái cập nhật động (`aria-live="polite"`), hỗ trợ điều hướng phím mũi tên (`ArrowLeft`/`ArrowRight`/`Home`/`End`), CSS Variables trong `:root` (không dùng `!important`), Responsive, Dark/Light mode và `prefers-reduced-motion`.

## Project Structure

Dự án tĩnh một trang (HTML5, CSS3, JavaScript thuần) nên giữ cấu trúc gọn trực tiếp theo quy chuẩn môn học mà không cần tách thư mục `components/`.

```text
ex20/
├── index.html                  # Cấu trúc HTML5 ngữ nghĩa (h1 -> h2), thanh công cụ & SVG filter
├── css/
│   └── style.css               # CSS variables, 13 preset hiệu ứng, responsive & dark/light mode
├── js/
│   └── script.js               # Xử lý chuyển 13 hiệu ứng, điều hướng phím & chuyển giao diện
├── images/
│   └── hoahong.gif             # Ảnh hoa hồng GIF89a nền trong suốt
├── screenshots/
│   └── ex20.png                # Ảnh chụp giao diện kết quả
└── README.md
```

## Installation

Dự án sử dụng thuần HTML5, CSS3 và JavaScript, không cần cài đặt gói phụ thuộc ngoài.

1. Clone repository về máy:
   ```bash
   git clone https://github.com/peterduckk7/cse122-2551261005.git
   cd cse122-2551261005
   ```
2. Mở thư mục dự án bằng Visual Studio Code (hoặc trình soạn thảo bất kỳ).

## Usage

1. Mở tệp `ex20/index.html` trực tiếp bằng trình duyệt (Chrome, Edge, Firefox, Safari) hoặc khởi chạy bằng **Live Server**.
2. Khi mở trang, hiệu ứng **Gray** (`grayscale(1)`) được kích hoạt mặc định.
3. Bấm vào bất kỳ nút nào trong 13 nút hiệu ứng (hoặc dùng phím mũi tên trái/phải khi đang focus trên thanh nút) để xem ảnh chuyển hiệu ứng mượt mà.
4. Bấm nút **Sáng / Tối** ở góc trên bên phải nếu muốn chuyển đổi nền giao diện.

## Code Example

```html
<svg class="svg-filters" aria-hidden="true" focusable="false">
  <defs>
    <filter id="wave-filter" x="-15%" y="-15%" width="130%" height="130%">
      <feTurbulence type="turbulence" baseFrequency="0.025 0.06" numOctaves="2" seed="3" result="waveNoise" />
      <feDisplacementMap in="SourceGraphic" in2="waveNoise" scale="14" xChannelSelector="R" yChannelSelector="G" />
    </filter>
  </defs>
</svg>
```

## Screenshot

![Giao diện Bài 20 - Phòng thí nghiệm hiệu ứng ảnh CSS3 & SVG Filter](screenshots/ex20.png)

## Author / Contact

- **Họ và tên:** Đinh Văn Đức
- **Mã sinh viên:** 2551261005
- **Email:** dinhvanduc1812@gmail.com
- **GitHub:** [peterduckk7](https://github.com/peterduckk7)
