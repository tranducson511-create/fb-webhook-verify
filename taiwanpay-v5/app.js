// TaiwanPay V5 - app.js
// Language separated from logic

const i18n = {
  vi: {
    sendNow: "Gửi tiền ngay",
    subtitle: "Chuyển tiền nhanh từ Đài Loan về Việt Nam. Phí cố định NT$150.",
    exchangeTitle: "Đổi tiền",
    youPay: "Bạn trả",
    fee: "Phí dịch vụ",
    receive: "Người nhận sẽ nhận",
    rate: "Tỷ giá khóa",
    amountLabel: "Số tiền gửi (TWD)",
    dirTW: "Đài → Việt",
    dirVN: "Việt → Đài",
    lock: "Khóa báo giá & Tiếp tục",
    payTitle: "Đưa màn hình cho nhân viên",
    countdownLabel: "Thời gian còn lại",
    showBtn: "Đưa màn hình cho nhân viên"
  },
  en: {
    sendNow: "Send Money Now",
    subtitle: "Fast transfer from Taiwan to Vietnam. Fixed fee NT$150.",
    exchangeTitle: "Exchange",
    youPay: "You pay",
    fee: "Service fee",
    receive: "Recipient receives",
    rate: "Locked rate",
    amountLabel: "Amount to send (TWD)",
    dirTW: "TW → VN",
    dirVN: "VN → TW",
    lock: "Lock quote & Continue",
    payTitle: "Show screen to staff",
    countdownLabel: "Time remaining",
    showBtn: "Show screen to staff"
  },
  "zh-TW": {
    sendNow: "立即匯款",
    subtitle: "快速從台灣匯款至越南。固定手續費 NT$150。",
    exchangeTitle: "換匯",
    youPay: "您支付",
    fee: "服務費",
    receive: "收款人收到",
    rate: "鎖定匯率",
    amountLabel: "匯出金額 (TWD)",
    dirTW: "台 → 越",
    dirVN: "越 → 台",
    lock: "鎖定報價並繼續",
    payTitle: "把螢幕給店員看",
    countdownLabel: "剩餘時間",
    showBtn: "把螢幕給店員看"
  },
  id: {
    sendNow: "Kirim Uang Sekarang",
    subtitle: "Transfer cepat dari Taiwan ke Vietnam. Biaya tetap NT$150.",
    exchangeTitle: "Tukar Uang",
    youPay: "Anda bayar",
    fee: "Biaya layanan",
    receive: "Penerima terima",
    rate: "Kurs terkunci",
    amountLabel: "Jumlah kirim (TWD)",
    dirTW: "TW → VN",
    dirVN: "VN → TW",
    lock: "Kunci penawaran & Lanjut",
    payTitle: "Tunjukkan layar ke petugas",
    countdownLabel: "Waktu tersisa",
    showBtn: "Tunjukkan layar ke petugas"
  },
  th: {
    sendNow: "ส่งเงินเลย",
    subtitle: "โอนเงินเร็วจากไต้หวันไปเวียดนาม ค่าธรรมเนียมคงที่ NT$150",
    exchangeTitle: "แลกเงิน",
    youPay: "คุณจ่าย",
    fee: "ค่าบริการ",
    receive: "ผู้รับได้รับ",
    rate: "อัตราล็อก",
    amountLabel: "จำนวนส่ง (TWD)",
    dirTW: "ไต้หวัน → เวียดนาม",
    dirVN: "เวียดนาม → ไต้หวัน",
    lock: "ล็อกราคาและดำเนินการ",
    payTitle: "แสดงหน้าจอให้พนักงาน",
    countdownLabel: "เวลาที่เหลือ",
    showBtn: "แสดงหน้าจอให้พนักงาน"
  }
};

let currentLang = localStorage.getItem('lang') || 'vi';
let direction = 'tw'; // tw = Taiwan to Vietnam
const RATE = 800; // 1 TWD = 800 VND
const FEE = 150;

function setLang(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);
  applyI18n();
  renderLangButtons();
}

function applyI18n() {
  const t = i18n[currentLang] || i18n.vi;
  const el = (id, text) => { const e = document.getElementById(id); if (e) e.textContent = text; };
  
  el('sendBtn', t.sendNow);
  el('subtitle', t.subtitle);
  el('title', t.exchangeTitle);
  el('youPayLabel', t.youPay);
  el('feeLabel', t.fee);
  el('receiveLabel', t.receive);
  el('rateLabel', t.rate);
  el('amountLabel', t.amountLabel);
  el('dirTW', t.dirTW);
  el('dirVN', t.dirVN);
  const lockBtn = document.querySelector('.btn-primary[onclick="lockQuote()"]');
  if (lockBtn) lockBtn.textContent = t.lock;
  el('payTitle', t.payTitle);
  el('countdownLabel', t.countdownLabel);
  el('showBtn', t.showBtn);
}

function renderLangButtons() {
  const container = document.getElementById('langSwitch');
  if (!container) return;
  const langs = [
    { code: 'vi', label: 'VI' },
    { code: 'en', label: 'EN' },
    { code: 'zh-TW', label: '繁' },
    { code: 'id', label: 'ID' },
    { code: 'th', label: 'TH' }
  ];
  container.innerHTML = langs.map(l => 
    `<button class="${currentLang === l.code ? 'active' : ''}" onclick="setLang('${l.code}')">${l.label}</button>`
  ).join('');
}

function calcExchange() {
  const input = document.getElementById('amountInput');
  if (!input) return;
  let amount = parseFloat(input.value) || 0;
  let youPay, receive;
  
  if (direction === 'tw') {
    youPay = amount;
    receive = (amount - FEE) * RATE;
    document.getElementById('youPay').textContent = `NT$ ${youPay.toLocaleString()}`;
    document.getElementById('receiveAmount').textContent = `${Math.max(0, receive).toLocaleString()} VND`;
  } else {
    // Simplified reverse
    youPay = Math.ceil((amount / RATE) + FEE);
    receive = amount;
    document.getElementById('youPay').textContent = `NT$ ${youPay.toLocaleString()}`;
    document.getElementById('receiveAmount').textContent = `${receive.toLocaleString()} VND`;
  }
}

function setDirection(dir) {
  direction = dir;
  document.getElementById('dirTW').className = dir === 'tw' ? 'btn-primary' : '';
  document.getElementById('dirVN').className = dir === 'vn' ? 'btn-primary' : '';
  document.getElementById('dirTW').style.background = dir === 'tw' ? '' : '#333';
  document.getElementById('dirVN').style.background = dir === 'vn' ? '' : '#333';
  calcExchange();
}

function lockQuote() {
  alert('Báo giá đã khóa. Chuyển đến thanh toán.');
  location.href = 'payment.html';
}

// Countdown for payment page
function startCountdown() {
  const el = document.getElementById('countdown');
  if (!el) return;
  let seconds = 29 * 60 + 59; // under 30 min orange
  const timer = setInterval(() => {
    seconds--;
    if (seconds < 0) { clearInterval(timer); el.textContent = '00:00'; el.className = 'countdown red'; return; }
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    el.textContent = `${m.toString().padStart(2,'0')}:${s.toString().padStart(2,'0')}`;
    if (seconds < 5 * 60) el.className = 'countdown red';
    else if (seconds < 30 * 60) el.className = 'countdown orange';
  }, 1000);
}

// Admin mock data - urgent first
const mockOrders = [
  { code: 'TP-20261228-001', customer: 'Nguyen Van A', amount: 'NT$ 5,000', status: 'Quá hạn', urgent: true, action: 'Nhắc khách' },
  { code: 'TP-20261228-002', customer: 'Tran Thi B', amount: 'NT$ 2,000', status: 'Sắp hết hạn', urgent: true, action: 'Tạo TwPay Card' },
  { code: 'TP-20261228-003', customer: 'Le Van C', amount: 'NT$ 10,000', status: 'Chờ gửi mã', urgent: false, action: 'Xác nhận đã nhận tiền' },
  { code: 'TP-20261228-004', customer: 'Pham Van D', amount: 'NT$ 1,500', status: 'Khách báo đã trả', urgent: true, action: 'Xác nhận đã nhận tiền' }
];

function renderAdminQueue() {
  const q = document.getElementById('queue');
  if (!q) return;
  q.innerHTML = mockOrders.map(o => `
    <div class="order-item ${o.urgent ? 'urgent' : ''}" onclick="showOrder('${o.code}')">
      <div>
        <div class="order-code">${o.code}</div>
        <div style="font-size:0.85rem; opacity:0.7;">${o.customer} · ${o.amount}</div>
      </div>
      <div>
        <span style="background:#333; padding:0.3rem 0.6rem; border-radius:12px; font-size:0.8rem;">${o.status}</span>
        <button class="btn-primary" style="padding:0.4rem 0.8rem; font-size:0.85rem; margin-left:0.5rem;" onclick="event.stopPropagation(); alert('${o.action}')">${o.action}</button>
      </div>
    </div>
  `).join('');
}

function showOrder(code) {
  const o = mockOrders.find(x => x.code === code);
  if (!o) return;
  document.getElementById('orderDetail').style.display = 'block';
  document.getElementById('detailCode').textContent = 'Mã đơn: ' + code;
  document.getElementById('dCustomer').textContent = o.customer;
  document.getElementById('dAmount').textContent = o.amount;
  document.getElementById('dStatus').textContent = o.status;
  document.getElementById('actionBtn').textContent = o.action;
  document.getElementById('pendingTasks').textContent = 'Việc còn thiếu: ' + (o.action === 'Tạo TwPay Card' ? 'Tạo thẻ thanh toán' : 'Xác nhận thanh toán');
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  renderLangButtons();
  applyI18n();
  
  const input = document.getElementById('amountInput');
  if (input) {
    input.addEventListener('input', calcExchange);
    calcExchange();
  }
  
  startCountdown();
  renderAdminQueue();
});
