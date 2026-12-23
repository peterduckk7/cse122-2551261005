# Bài 27: Trang sản phẩm du lịch với Card, Modal & Accordion

## Description

Trang **“Danh lam thắng cảnh”** kết hợp 3 thành phần tương tác hiện đại của **Bootstrap 6 (`6.0.0-alpha.2`)**: lưới 3 thẻ địa danh đồng chiều cao (`Card`), hộp thoại chi tiết dựa trên thẻ `<dialog>` gốc của trình duyệt (`Dialog`) và danh sách câu hỏi thường gặp đóng/mở độc quyền dựng trên thẻ `<details name="ac">` (`Accordion`).

### Kỹ thuật chính

- **Lưới Card đáp ứng nhiều mức:** `.row.g-7` kết hợp `.sm:col-6.lg:col-4` (1 cột điện thoại, 2 cột từ `576px`, 3 cột từ `1024px`), ảnh `.card-img-top` cao `175px` (`object-fit: cover`) và nút **Chi tiết** (`button.btn-solid.theme-danger.mt-auto.w-100`).
- **Bootstrap 6 Native Dialog (`<dialog id="md">`):** Lắng nghe sự kiện `show.bs.dialog`, đọc `data-title` và `data-info` từ `event.relatedTarget` để cập nhật động `#mdTitle` và `#mdBody`, hỗ trợ sẵn phím `Esc` và khoá tiêu điểm.
- **Native Exclusive Accordion (`<details name="ac">`):** Hai mục dùng chung thuộc tính `name="ac"` tự động đóng mục cũ khi mở mục mới mà không cần JavaScript bổ sung.

## Project Structure

Dự án tĩnh một trang nên giữ cấu trúc gọn trực tiếp theo chuẩn môn học mà không cần tách thư mục `components/`.

```text
ex27/
├── index.html                  # Lưới 3 Card, Accordion <details> & hộp thoại <dialog id="md">
├── css/
│   └── style.css               # Biến CSS :root, ảnh cao 175px, hover mượt & dark mode
├── js/
│   └── script.js               # ES Module lắng nghe show.bs.dialog cập nhật #mdTitle/#mdBody
├── images/
│   ├── 2-son-doong.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
└── README.md
```

## Installation

1. Clone repository về máy:
   ```bash
   git clone https://github.com/peterduckk7/cse122-2551261005.git
   cd cse122-2551261005
   ```
2. Khởi chạy qua HTTP server cục bộ (ví dụ **Live Server** trong VS Code) để ES Module `<script type="module">` hoạt động đầy đủ và nạp Bootstrap 6 từ CDN.

## Usage

1. Mở `ex27/index.html` qua **Live Server**.
2. Bấm nút **Chi tiết** trên từng thẻ (*Hang Sơn Đoòng*, *Đồng bằng sông Cửu Long*, *Động Phong Nha*) để mở hộp thoại `<dialog>` xem lịch trình và giá vé tương ứng.
3. Bấm vào các tiêu đề trong phần câu hỏi thường gặp bên dưới để chuyển đổi giữa *Kinh nghiệm du lịch* và *Chi phí dự kiến*.

## Code Example

```javascript
dialogElement.addEventListener("show.bs.dialog", (event) => {
  const trigger = event.relatedTarget;
  if (trigger) {
    dialogTitle.textContent = trigger.getAttribute("data-title") ?? "";
    dialogBody.textContent = trigger.getAttribute("data-info") ?? "";
  }
});
```

## Author / Contact

- **Họ và tên:** Đinh Văn Đức
- **Mã sinh viên:** 2551261005
- **Email:** dinhvanduc1812@gmail.com
- **GitHub:** [peterduckk7](https://github.com/peterduckk7)
