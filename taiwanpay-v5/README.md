# TaiwanPay V5 — Static HTML/CSS/JS (Hostinger)

**Phiên bản tĩnh** phù hợp deploy trực tiếp vào `public_html` trên Hostinger shared hosting.  
**Không** dùng React/Node. API token Hostinger chỉ ĐỌC. FTP 21/22 không kết nối được từ xa. File Manager hPanel là cách duy nhất.

## Cấu trúc
```
taiwanpay-v5/
├── index.html      # Trang chủ (neon tím quanh logo, 101 Taipei bóng mờ mép phải, 3 iPhone cam xếp lệch ~30°, nút cam rực, sương mờ)
├── exchange.html   # Đổi tiền (số lớn lên trước, bạn trả / phí NT$150 / người nhận, khóa báo giá, 2 chiều)
├── payment.html    # Thẻ thanh toán (3 mã Code 39, nút nền trắng, câu 我要繳費，條碼在這裡。, đồng hồ <30p cam / <5p đỏ)
├── admin.html      # Admin V5 (hàng đợi gấp lên trước, mã đơn đầu dòng, nút theo việc, 3 cột, watermark go-vn, 2 giờ cạnh nhau, Trừ 2 phút, việc thiếu hiện ngay)
├── style.css
├── app.js          # Logic + 5 ngôn ngữ (VI / EN / 繁中 / ID / TH) tách khỏi logic. Câu thu ngân luôn tiếng Trung.
└── README.md
```

## Checklist 5 bước Deploy lên taiwanpayapp.com

1. Đăng nhập **hPanel Hostinger** → **File Manager** → vào thư mục `public_html`.
2. Upload toàn bộ file trong thư mục `taiwanpay-v5/` này vào `public_html/` (có thể ghi đè hoặc đặt vào subfolder rồi chỉnh index).
3. Xóa hoặc đổi tên các file PHP cũ (`index.php`, `admin.php`...) để tránh conflict. Chỉ giữ HTML/CSS/JS.
4. Kiểm tra truy cập `https://taiwanpayapp.com` — trang chủ phải hiện logo neon tím + nút cam "Gửi tiền ngay" + 101 Taipei mờ bên phải + 3 điện thoại cam.
5. Bảo mật bổ sung (Cloudflare + backend sau):
   - Bật **Cloudflare WAF**.
   - Rate limit API: **3 lần/giờ/IP**.
   - Admin: mã hóa PIN, ghi log mọi thao tác.
   - Không để file `.env` / key trong public_html.

## Tính năng đã implement (demo client-side)

- Trang chủ đúng mô tả visual.
- Đổi tiền: số lớn, phí cố định NT$150, khóa báo giá, 2 chiều.
- Thanh toán: 3 Code 39 (`151001K5G`, `00MRT261001ARMJK`, `035782000001150`), nút trắng, câu thu ngân ZH cố định, timer màu đúng.
- Admin: ưu tiên queue, mã đơn đầu dòng, action button theo status, 3 cột, watermark, 2 giờ cạnh nhau, nút Trừ 2 phút, missing tasks hiện ngay.
- 5 ngôn ngữ tách khỏi logic. Cashier luôn tiếng Trung.

**Repo:** https://github.com/tranducson511-create/fb-webhook-verify/tree/main/taiwanpay-v5
