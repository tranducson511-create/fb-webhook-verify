// TaiwanPay V5 - App Logic (static mock)
const i18n = {
  vi: {
    sendNow: "Gửi tiền ngay",
    exchangeTitle: "Đổi tiền",
    youPay: "Bạn trả",
    fee: "Phí",
    recipient: "Người nhận",
    lockQuote: "Khóa báo giá",
    twToVn: "Đài → Việt",
    vnToTw: "Việt → Đài",
    paymentTitle: "Thẻ thanh toán",
    showScreen: "Đưa màn hình cho nhân viên",
    adminTitle: "Admin V5",
    createCard: "Tạo TwPay Card",
    confirmReceived: "Xác nhận đã nhận tiền",
    remind: "Nhắc khách",
    minus2min: "Trừ 2 phút",
    missing: "Việc còn thiếu"
  },
  en: {
    sendNow: "Send Money Now",
    exchangeTitle: "Exchange",
    youPay: "You pay",
    fee: "Fee",
    recipient: "Recipient",
    lockQuote: "Lock quote",
    twToVn: "TW → VN",
    vnToTw: "VN → TW",
    paymentTitle: "Payment Card",
    showScreen: "Show screen to staff",
    adminTitle: "Admin V5",
    createCard: "Create TwPay Card",
    confirmReceived: "Confirm received",
    remind: "Remind customer",
    minus2min: "Minus 2 min",
    missing: "Missing tasks"
  },
  zh: {
    sendNow: "立即匯款",
    exchangeTitle: "換匯",
    youPay: "您支付",
    fee: "手續費",
    recipient: "收款人",
    lockQuote: "鎖定報價",
    twToVn: "台 → 越",
    vnToTw: "越 → 台",
    paymentTitle: "付款卡",
    showScreen: "把畫面給店員",
    adminTitle: "管理後台 V5",
    createCard: "建立 TwPay Card",
    confirmReceived: "確認已收款",
    remind: "提醒客戶",
    minus2min: "減 2 分鐘",
    missing: "缺少項目"
  },
  id: {
    sendNow: "Kirim Uang Sekarang",
    exchangeTitle: "Tukar Uang",
    youPay: "Anda bayar",
    fee: "Biaya",
    recipient: "Penerima",
    lockQuote: "Kunci penawaran",
    twToVn: "TW → VN",
    vnToTw: "VN → TW",
    paymentTitle: "Kartu Pembayaran",
    showScreen: "Tunjukkan layar ke staf",
    adminTitle: "Admin V5",
    createCard: "Buat TwPay Card",
    confirmReceived: "Konfirmasi diterima",
    remind: "Ingatkan pelanggan",
    minus2min: "Kurangi 2 menit",
    missing: "Tugas kurang"
  },
  th: {
    sendNow: "ส่งเงินทันที",
    exchangeTitle: "แลกเงิน",
    youPay: "คุณจ่าย",
    fee: "ค่าธรรมเนียม",
    recipient: "ผู้รับ",
    lockQuote: "ล็อคราคา",
    twToVn: "ไต้หวัน → เวียดนาม",
    vnToTw: "เวียดนาม → ไต้หวัน",
    paymentTitle: "บัตรชำระเงิน",
    showScreen: "แสดงหน้าจอให้พนักงาน",
    adminTitle: "แอดมิน V5",
    createCard: "สร้าง TwPay Card",
    confirmReceived: "ยืนยันรับเงินแล้ว",
    remind: "เตือนลูกค้า",
    minus2min: "ลบ 2 นาที",
    missing: "งานที่ขาด"
  }
};

let currentLang = localStorage.getItem('lang') || 'vi';
const CASHIER_SENTENCE = "我要繳費，條碼在這裡。"; // Always Chinese

function t(key) {
  return i18n[currentLang]?.[key] || i18n.vi[key] || key;
}

function setLang(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);
  applyTranslations();
  document.querySelectorAll('.lang-switch button').forEach(b => {
    b.classList.toggle('active', b.dataset.lang === lang);
  });
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });
}

// Mock exchange rates
const rates = { twToVn: 780, vnToTw: 0.00128 };
let locked = false;

function updateExchange(dir = 'twToVn') {
  const amount = dir === 'twToVn' ? 10000 : 1000000;
  const fee = 150;
  const receive = dir === 'twToVn' ? Math.round(amount * rates.twToVn) : Math.round(amount * rates.vnToTw);
  document.getElementById('you-pay-amount').textContent = amount.toLocaleString();
  document.getElementById('fee-amount').textContent = `NT$${fee}`;
  document.getElementById('receive-amount').textContent = receive.toLocaleString();
  document.getElementById('currency-from').textContent = dir === 'twToVn' ? 'NT$' : 'VND';
  document.getElementById('currency-to').textContent = dir === 'twToVn' ? 'VND' : 'NT$';
}

// Countdown (mock 28 min)
let remaining = 28 * 60;
function updateCountdown() {
  const el = document.getElementById('countdown');
  if (!el) return;
  const m = Math.floor(remaining / 60);
  const s = remaining % 60;
  el.textContent = `${m}:${s.toString().padStart(2,'0')}`;
  el.className = 'countdown ' + (m < 5 ? 'red' : m < 30 ? 'orange' : '');
  if (remaining > 0) remaining--;
}

// Barcodes
function renderBarcodes() {
  const codes = ['151001K5G', '00MRT261001ARMJK', '035782000001150'];
  codes.forEach((code, i) => {
    const svg = document.getElementById(`barcode-${i}`);
    if (svg && window.JsBarcode) {
      JsBarcode(svg, code, { format: "CODE39", width: 1.5, height: 50, displayValue: false, margin: 0 });
    }
  });
}

// Admin mock data
const mockOrders = [
  { id: 'TP20251227001', status: 'overdue', expires: '19:50', slip: '10:50', customer: 'Nguyen A', amount: 5000 },
  { id: 'TP20251227002', status: 'expiring', expires: '20:10', slip: '11:10', customer: 'Tran B', amount: 12000 },
  { id: 'TP20251227003', status: 'waiting', expires: '21:00', slip: '12:00', customer: 'Le C', amount: 8000 },
  { id: 'TP20251227004', status: 'reported', expires: '19:30', slip: '10:30', customer: 'Pham D', amount: 3000 }
];

function renderQueue() {
  const q = document.getElementById('queue-list');
  if (!q) return;
  q.innerHTML = mockOrders.map(o => `
    <div class="queue-item ${o.status}" onclick="selectOrder('${o.id}')">
      <strong>${o.id}</strong><br>
      <small>${o.customer} · NT$${o.amount.toLocaleString()}</small>
    </div>
  `).join('');
}

function selectOrder(id) {
  const o = mockOrders.find(x => x.id === id);
  if (!o) return;
  document.getElementById('order-id').textContent = o.id;
  document.getElementById('slip-time').textContent = o.slip;
  document.getElementById('expire-time').textContent = o.expires;
  document.getElementById('order-customer').textContent = o.customer;
  document.getElementById('order-amount').textContent = `NT$${o.amount.toLocaleString()}`;
  // Dynamic button
  const btn = document.getElementById('main-action');
  if (o.status === 'waiting') { btn.textContent = t('createCard'); btn.className = 'action-btn btn-primary'; }
  else if (o.status === 'reported') { btn.textContent = t('confirmReceived'); btn.className = 'action-btn btn-success'; }
  else { btn.textContent = t('remind'); btn.className = 'action-btn btn-warn'; }
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  // Lang buttons
  document.querySelectorAll('.lang-switch button').forEach(b => {
    b.addEventListener('click', () => setLang(b.dataset.lang));
  });
  setLang(currentLang);

  updateExchange('twToVn');
  document.querySelectorAll('.direction-toggle button').forEach(b => {
    b.addEventListener('click', () => {
      document.querySelectorAll('.direction-toggle button').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      updateExchange(b.dataset.dir);
    });
  });

  setInterval(updateCountdown, 1000);
  renderBarcodes();
  renderQueue();
  if (mockOrders.length) selectOrder(mockOrders[0].id);

  // Rate limit mock log
  console.log('[Security] Rate limit: 3 req/hour/IP (server-side recommended)');
  console.log('[Security] Admin log enabled (localStorage mock)');
});

// Export for admin page
window.t = t;
window.setLang = setLang;
window.selectOrder = selectOrder;
