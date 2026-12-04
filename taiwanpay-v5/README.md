# TaiwanPay V5 - Static Deploy (Hostinger)

**Phiên bản tĩnh HTML/CSS/JS** phù hợp với Hostinger shared hosting (public_html PHP).  
**Không** dùng React/Node build. Deploy bằng File Manager hPanel.

## Các file trong thư mục này

- `index.html` — Trang chủ (neon tím logo, 101 Taipei bóng mờ, 3 iPhone cam nghiêng 30°, nút Gửi tiền ngay cam rực, sương mờ)
- `style.css` — Toàn bộ style
- `app.js` — Logic + 5 ngôn ngữ (VI, EN, 繁中, ID, TH). Câu thu ngân luôn tiếng Trung.
- `admin.html` — Admin V5 (hàng đợi ưu tiên, mã đơn đầu dòng, nút theo việc, 3 cột, watermark chỉ admin, 2 giờ cạnh nhau, nút Trừ 2 phút rõ, việc thiếu hiện trên nút)
- `README.md` — File này

## Checklist 5 bước Deploy lên taiwanpayapp.com

1. **Đăng nhập hPanel Hostinger** → File Manager → vào thư mục `public_html`.
2. **Tạo thư mục** `taiwanpay-v5` (hoặc upload đè nếu muốn thay thế trang hiện tại).  
   *Lưu ý: API Hostinger token chỉ ĐỌC. FTP 21/22 không kết nối được từ xa. Chỉ dùng File Manager.*
3. **Upload** toàn bộ file: `index.html`, `style.css`, `app.js`, `admin.html` vào thư mục đó.
4. **Kiểm tra** truy cập: `https://taiwanpayapp.com/taiwanpay-v5/` (hoặc root nếu bạn đặt index.html ở public_html).  
   Admin: `https://taiwanpayapp.com/taiwanpay-v5/admin.html`
5. **Bảo mật thêm**:
   - Bật Cloudflare WAF + rate limit (API 3 lần/giờ/IP).
   - Admin: mã hóa PIN, ghi log mọi thao tác.
   - Không để file `.env` hoặc key trong public_html.

## Tính năng đã implement (demo)

- Trang chủ đúng mô tả visual.
- Trang đổi tiền: số lớn trước, phí NT$150 cố định, khóa báo giá, 2 chiều.
- Thẻ thanh toán: 3 mã vạch Code 39 demo, nút nền trắng, câu 我要繳費，條碼在這裡。, đếm ngược màu cam (<30p) / đỏ (<5p).
- Admin: ưu tiên (quá hạn → sắp hết hạn → chờ mã → đã báo trả), 3 cột chi tiết.
- 5 ngôn ngữ tách biệt, cashier message luôn ZH.
- Sẵn sàng tích hợp rate-limit / WAF / log / PIN encrypt ở backend PHP sau này.

**SHA commit** sẽ được báo sau khi push lên GitHub.  
Repo: `tranducson511-create/fb-webhook-verify` → thư mục `taiwanpay-v5/`
