# TaiwanPay V5 - Static Deploy Package

**Phiên bản:** V5 (Static HTML/CSS/JS)  
**Ngày:** 2026-12-28  
**Mục đích:** Thay thế site PHP hiện tại trên Hostinger shared hosting.

## Cấu trúc thư mục

```
taiwanpay-v5/
├── index.html      # Trang chủ (neon tím, Taipei 101, 3 iPhone cam)
├── exchange.html   # Trang đổi tiền (số lớn, phí NT$150, khóa báo giá)
├── payment.html    # Thẻ thanh toán khách (3 mã Code 39, đồng hồ đếm ngược)
├── admin.html      # Admin V5 (hàng đợi ưu tiên, 3 cột)
├── style.css       # Toàn bộ style
├── app.js          # Logic + 5 ngôn ngữ (VI/EN/繁/ID/TH)
└── README.md
```

## Checklist 5 bước Deploy lên Hostinger (File Manager)

1. **Đăng nhập hPanel** → File Manager → vào thư mục `public_html`.
2. **Tải toàn bộ file** trong thư mục `taiwanpay-v5/` này lên `public_html/` (có thể ghi đè file cũ nếu cần, hoặc đặt vào subfolder rồi chỉnh index).
3. **Xóa hoặc đổi tên** các file PHP cũ (index.php, admin.php...) để tránh conflict. Giữ lại chỉ HTML/CSS/JS.
4. **Kiểm tra** truy cập `https://taiwanpayapp.com` — trang chủ phải hiện logo neon tím + nút cam "Gửi tiền ngay".
5. **Cloudflare** (nếu đã bật): Bật WAF, rate limit rule cho path `/` và các API nếu có (3 request/giờ/IP). Kiểm tra admin.html chỉ admin truy cập.

## Bảo mật ghi chú

- Rate limit API: Cấu hình trên Cloudflare (3 lần/giờ/IP).
- Admin log: Thêm logging phía server khi có backend.
- Mã hóa PIN: Không lưu plain text. Dùng bcrypt hoặc Web Crypto nếu có form PIN.
- Câu thu ngân luôn tiếng Trung: Đã hardcode trong payment.html (`我要繳費，條碼在這裡。`).

## Ngôn ngữ

5 ngôn ngữ được tách riêng trong object `i18n` của `app.js`. Chuyển ngôn ngữ bằng nút góc trên phải. Câu thu ngân luôn là tiếng Trung.

## Lưu ý kỹ thuật

- Bản này là **static**. Không cần Node/React trên shared hosting.
- Barcode dùng JsBarcode CDN (Code 39).
- Đồng hồ đếm ngược: dưới 30 phút màu cam, dưới 5 phút màu đỏ.
- Admin mock data để demo. Thay bằng API thật khi có backend.

**Repo:** https://github.com/tranducson511-create/fb-webhook-verify/tree/main/taiwanpay-v5
