# TaiwanPay V5 — Static HTML/CSS/JS (Hostinger)

**Phiên bản tĩnh** phù hợp deploy trực tiếp vào `public_html` trên Hostinger.  
**Không** dùng React/Node. API token Hostinger chỉ ĐỌC. FTP 21/22 không kết nối được từ xa. Chỉ dùng **File Manager** hPanel.

## File trong thư mục `taiwanpay-v5/`

| File | Mô tả |
|------|--------|
| `index.html` | Trang chủ: neon tím quanh logo, 101 Taipei bóng mờ mép phải, 3 iPhone cam xếp lệch 30°, nút **Gửi tiền ngay** cam rực, sương mờ |
| `exchange.html` | Trang đổi tiền: số lớn lên trước, Bạn trả / Phí NT$150 / Người nhận, khóa báo giá, cả 2 chiều Đài↔Việt |
| `payment.html` | Thẻ thanh toán: 3 mã vạch Code 39 (JsBarcode), nút nền trắng "Đưa màn hình cho nhân viên", câu **我要繳費，條碼在這裡。** (luôn tiếng Trung), đếm ngược (cam <30 phút, đỏ <5 phút) |
| `admin.html` | Admin V5: hàng đợi ưu tiên (quá hạn → sắp hết hạn → chờ mã → khách báo đã trả), mã đơn đầu dòng, nút đổi theo việc, trang đơn 3 cột, ảnh + watermark go-vn chỉ admin, 2 giờ cạnh nhau, nút Trừ 2 phút rõ, việc thiếu hiện trên nút gửi |
| `style.css` | Toàn bộ style (neon, fog, iPhone, admin queue...) |
| `app.js` | Logic + i18n 5 ngôn ngữ (VI, EN, 繁中, ID, TH) tách biệt. Cashier sentence luôn ZH |
| `README.md` | File này |

## Checklist 5 bước Deploy lên taiwanpayapp.com

1. Đăng nhập **hPanel Hostinger** → **File Manager** → vào `public_html`.
2. Tạo thư mục `taiwanpay-v5` (hoặc upload đè nếu muốn thay trang hiện tại).  
   *Lưu ý: Không dùng API token (chỉ đọc) và không dùng FTP từ xa.*
3. Upload toàn bộ file: `index.html`, `exchange.html`, `payment.html`, `admin.html`, `style.css`, `app.js`.
4. Truy cập kiểm tra:
   - Trang chủ: `https://taiwanpayapp.com/taiwanpay-v5/`
   - Admin: `https://taiwanpayapp.com/taiwanpay-v5/admin.html`
5. Bảo mật bổ sung (Cloudflare + backend sau):
   - Bật **Cloudflare WAF**.
   - Rate limit API: **3 lần/giờ/IP**.
   - Admin: mã hóa PIN, ghi log mọi thao tác.
   - Không để file `.env` / key trong public_html.

## Tính năng đã implement (demo client-side)

- Trang chủ đúng mô tả visual.
- Đổi tiền: số lớn, phí cố định NT$150, khóa báo giá, 2 chiều.
- Thanh toán: 3 Code 39, nút trắng, câu thu ngân ZH cố định, timer màu đúng.
- Admin: ưu tiên queue, mã đơn đầu dòng, action button theo status, 3 cột, watermark, 2 giờ cạnh nhau, nút Trừ 2 phút, missing tasks hiện ngay.
- 5 ngôn ngữ tách khỏi logic. Cashier luôn tiếng Trung.

Repo: `tranducson511-create/fb-webhook-verify` → `taiwanpay-v5/`
