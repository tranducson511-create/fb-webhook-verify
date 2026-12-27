# TaiwanPay V5 - Static Deploy Package

## Overview
Static HTML/CSS/JS version of TaiwanPay V5 for Hostinger shared hosting (public_html).
**DO NOT** deploy React/Node build directly. Use these static files.

## Files
- `index.html` — Homepage + Exchange + Payment Card
- `admin.html` — Admin V5 panel
- `style.css` — Styles (neon, layout, languages)
- `app.js` — Logic (exchange, countdown, i18n, mock admin)
- `README.md` — This file

## Features Implemented (Client-side Mock)
1. Homepage: Neon purple logo border (CSS), Taipei 101 misty right edge (CSS/SVG placeholder), 3 tilted orange iPhone boxes (CSS), bright orange "Gửi tiền ngay" button, misty decorations.
2. Exchange: Large numbers first, you pay / NT$150 fee / recipient, lock quote, both TW↔VN directions.
3. Payment card: 3 Code 39 barcodes (JsBarcode), white "Đưa màn hình cho nhân viên" button, fixed Chinese sentence `我要繳費，條碼在這裡。`, minute-accurate countdown (orange <30min, red <5min).
4. Admin: Priority queue (overdue, expiring, waiting code, reported paid), order ID first, context buttons (Create TwPay Card / Confirm received / Remind), 3-column order view, watermark note, dual times, "Trừ 2 phút" button, missing tasks indicator.
5. 5 languages: VI, EN, ZH-TW, ID, TH. Language separated from logic. Cashier sentence always Traditional Chinese.
6. Security notes: Cloudflare WAF (manual), rate limit (client mock 3/h), admin log (localStorage), PIN encrypt note.

## Deploy Checklist (5 steps)
1. Download the `taiwanpay-v5/` folder from GitHub.
2. Log into Hostinger hPanel → File Manager → `public_html`.
3. Upload all files from `taiwanpay-v5/` (overwrite or backup old PHP first).
4. Ensure `index.html` is the entry (rename if needed or set DirectoryIndex).
5. Clear Cloudflare cache + test all pages / language switch / admin (PIN mock: 1234).

## Notes
- Images: Logo neon and Taipei 101 are CSS/SVG. Upload generated images to `/images/` if desired and update paths.
- Barcodes use JsBarcode CDN.
- All data is mock/localStorage. No real API/backend.
- For production: integrate real backend, move admin behind auth, enable Cloudflare WAF + rate limiting on server.

## GitHub
Pushed to: https://github.com/tranducson511-create/fb-webhook-verify/tree/main/taiwanpay-v5
