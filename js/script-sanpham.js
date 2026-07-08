const PRODUCTS = [
  {
    id: 1, cat: 'keyboard', label: 'Bàn phím cơ', emoji: '⌨️',
    img: '../assets/img/1.webp', name: 'Keychron Q1 Pro TKL Wireless',
    price: '3.200.000đ', badge: 'Mới', badgeClass: 'new',
    rating: 4.8, reviews: 124, stock: 15,
    description: 'Bàn phím cơ không dây cao cấp layout TKL với gasket mount, kết nối Bluetooth 5.1 & USB-C. Switch Gateron G Pro Red được lắp sẵn, PCB RGB per-key. Vỏ nhôm CNC nguyên khối siêu bền.',
    specs: [
      { label: 'Layout', value: 'TKL (87 phím)' },
      { label: 'Switch', value: 'Gateron G Pro Red' },
      { label: 'Kết nối', value: 'Bluetooth 5.1 / USB-C' },
      { label: 'Vỏ máy', value: 'Nhôm CNC' },
      { label: 'Backlight', value: 'RGB per-key' },
      { label: 'Pin', value: '4.000 mAh' }
    ]
  },
  {
    id: 2, cat: 'keyboard', label: 'Bàn phím cơ', emoji: '⌨️',
    img: '../assets/img/2.jpg', name: 'HHKB Professional Hybrid Type-S',
    price: '5.600.000đ', badge: 'Hot', badgeClass: 'hot',
    rating: 4.9, reviews: 87, stock: 5,
    description: 'Huyền thoại bàn phím Topre switch 45g, âm thanh cực kỳ êm dịu (Type-S). Kết nối đa thiết bị qua Bluetooth & USB. Được giới lập trình viên và writer yêu thích toàn cầu.',
    specs: [
      { label: 'Layout', value: '60% (60 phím)' },
      { label: 'Switch', value: 'Topre 45g' },
      { label: 'Kết nối', value: 'Bluetooth 4.2 / USB' },
      { label: 'Vỏ máy', value: 'Nhựa ABS cao cấp' },
      { label: 'Đa thiết bị', value: '4 thiết bị' },
      { label: 'Xuất xứ', value: 'Nhật Bản' }
    ]
  },
  {
    id: 3, cat: 'keyboard', label: 'Bàn phím cơ', emoji: '⌨️',
    img: '../assets/img/3.webp', name: 'NuPhy Air75 V2 Wireless',
    price: '2.450.000đ', badge: 'Sale', badgeClass: 'sale',
    rating: 4.6, reviews: 210, stock: 30,
    description: 'Bàn phím không dây 75% siêu mỏng, thiết kế low-profile hiện đại. Switch Gateron Low-Profile 2.0, pin sạc nhanh 3.000mAh, RGB backlight. Tương thích Windows/Mac.',
    specs: [
      { label: 'Layout', value: '75% (82 phím)' },
      { label: 'Switch', value: 'Gateron LP 2.0 Red' },
      { label: 'Kết nối', value: 'Bluetooth 5.0 / 2.4G / USB-C' },
      { label: 'Chiều cao', value: 'Low-profile' },
      { label: 'Pin', value: '3.000 mAh' },
      { label: 'Trọng lượng', value: '560g' }
    ]
  },
  {
    id: 4, cat: 'keyboard', label: 'Bàn phím cơ', emoji: '⌨️',
    img: '../assets/img/4.jpg', name: 'Feker IK75 Pro Gasket',
    price: '1.890.000đ', badge: null, badgeClass: '',
    rating: 4.5, reviews: 56, stock: 20,
    description: 'Bàn phím gasket mount 75% tầm trung với độ nảy êm mượt. PCB hot-swap, hỗ trợ switch 3/5 chân. Foam case + foam PCB giảm tiếng ồn hiệu quả.',
    specs: [
      { label: 'Layout', value: '75% (84 phím)' },
      { label: 'Mounting', value: 'Gasket mount' },
      { label: 'Hot-swap', value: 'Có (3/5 chân)' },
      { label: 'Backlight', value: 'RGB per-key' },
      { label: 'Kết nối', value: 'USB-C' },
      { label: 'Foam', value: 'Case foam + PCB foam' }
    ]
  },
  {
    id: 5, cat: 'keyboard', label: 'Bàn phím cơ', emoji: '⌨️',
    img: '../assets/img/16.webp', name: 'Ducky One 3 SF Daybreak',
    price: '2.190.000đ', badge: 'Mới', badgeClass: 'new',
    rating: 4.7, reviews: 64, stock: 22,
    description: 'Bàn phím SF 65% màu Daybreak nổi bật, chất lượng gia công Ducky quen thuộc. Switch Cherry MX chính hãng, keycap PBT double-shot, hỗ trợ hot-swap.',
    specs: [
      { label: 'Layout', value: 'SF 65% (68 phím)' },
      { label: 'Switch', value: 'Cherry MX (tùy chọn)' },
      { label: 'Hot-swap', value: 'Có (3 chân)' },
      { label: 'Keycap', value: 'PBT Double-shot' },
      { label: 'Kết nối', value: 'USB-C' },
      { label: 'Backlight', value: 'RGB per-key' }
    ]
  },

  {
    id: 6, cat: 'switch', label: 'Switch', emoji: '🎮',
    img: '../assets/img/5.webp', name: 'Gateron Yellow Pro (x10)',
    price: '120.000đ', badge: 'Hot', badgeClass: 'hot',
    rating: 4.7, reviews: 389, stock: 500,
    description: 'Switch linear nhẹ tay cực kỳ mượt mà, lực kích hoạt 35g, pre-lubed sẵn từ nhà máy. Thân trong suốt, LED chiếu sáng đẹp. Lý tưởng cho game thủ tốc độ cao.',
    specs: [
      { label: 'Loại', value: 'Linear' },
      { label: 'Lực kích hoạt', value: '35g' },
      { label: 'Hành trình', value: '4mm (kích hoạt 2mm)' },
      { label: 'Vỏ', value: 'Nylon trong suốt' },
      { label: 'Stem', value: 'POM vàng' },
      { label: 'Số lượng', value: 'x10 switch' }
    ]
  },
  {
    id: 7, cat: 'switch', label: 'Switch', emoji: '🎮',
    img: '../assets/img/6.jpg', name: 'Boba U4T Tactile 62g (x10)',
    price: '145.000đ', badge: null, badgeClass: '',
    rating: 4.8, reviews: 201, stock: 300,
    description: 'Switch tactile premium với bump rõ ràng, lực 62g. Thân Nylon mờ giảm âm thanh tốt, không clicky. Được cộng đồng đánh giá là một trong những tactile hay nhất tầm giá.',
    specs: [
      { label: 'Loại', value: 'Tactile' },
      { label: 'Lực kích hoạt', value: '62g' },
      { label: 'Hành trình', value: '4mm' },
      { label: 'Vỏ', value: 'Nylon mờ (giảm âm)' },
      { label: 'Bump', value: 'Tactile rõ ràng' },
      { label: 'Số lượng', value: 'x10 switch' }
    ]
  },
  {
    id: 8, cat: 'switch', label: 'Switch', emoji: '🎮',
    img: '../assets/img/7.jpg', name: 'Akko CS Jelly Blue (x45)',
    price: '280.000đ', badge: 'Mới', badgeClass: 'new',
    rating: 4.5, reviews: 98, stock: 150,
    description: 'Bộ 45 switch linear màu xanh trong suốt, factory lubed. Âm thanh thock, mượt. Phù hợp cả game lẫn typing. Tương thích hot-swap phổ thông.',
    specs: [
      { label: 'Loại', value: 'Linear' },
      { label: 'Lực kích hoạt', value: '45g' },
      { label: 'Hành trình', value: '4mm' },
      { label: 'Pre-lubed', value: 'Có' },
      { label: 'Màu sắc', value: 'Xanh trong suốt' },
      { label: 'Số lượng', value: 'x45 switch' }
    ]
  },
  {
    id: 9, cat: 'switch', label: 'Switch', emoji: '🎮',
    img: '../assets/img/17.jpg', name: 'Akko CS Silver Speed (x45)',
    price: '260.000đ', badge: 'Sale', badgeClass: 'sale',
    rating: 4.4, reviews: 71, stock: 180,
    description: 'Switch linear siêu nhanh, hành trình ngắn 3.5mm, lực nhẹ 43.5g, thích hợp cho game bắn súng cần phản xạ tức thời.',
    specs: [
      { label: 'Loại', value: 'Linear (Speed)' },
      { label: 'Lực kích hoạt', value: '43.5g' },
      { label: 'Hành trình', value: '3.5mm (kích hoạt 1.5mm)' },
      { label: 'Pre-lubed', value: 'Có' },
      { label: 'Màu sắc', value: 'Bạc trong suốt' },
      { label: 'Số lượng', value: 'x45 switch' }
    ]
  },

  {
    id: 10, cat: 'keycap', label: 'Keycap', emoji: '🔑',
    img: '../assets/img/8.jpg', name: 'GMK Dracula PBT Double-shot',
    price: '850.000đ', badge: null, badgeClass: '',
    rating: 4.7, reviews: 143, stock: 25,
    description: 'Keycap PBT double-shot chủ đề Dracula nổi tiếng. Màu tím đen huyền bí, chú thích sắc nét không phai. Cherry profile chuẩn, tương thích đa số bàn phím MX.',
    specs: [
      { label: 'Chất liệu', value: 'PBT Double-shot' },
      { label: 'Profile', value: 'Cherry' },
      { label: 'Layout', value: 'ANSI + ISO' },
      { label: 'Màu sắc', value: 'Tím / Đen' },
      { label: 'Số lượng', value: '143 nút' },
      { label: 'Tương thích', value: 'MX & clone' }
    ]
  },
  {
    id: 11, cat: 'keycap', label: 'Keycap', emoji: '🔑',
    img: '../assets/img/9.webp', name: 'PBTfans WoB — White on Black',
    price: '680.000đ', badge: 'Mới', badgeClass: 'new',
    rating: 4.6, reviews: 77, stock: 40,
    description: 'Keycap WoB (White on Black) thanh lịch, profile Cherry chuẩn. PBT dày, chống bóng, chống mài mòn. Phù hợp thiết kế tối giản, chuyên nghiệp.',
    specs: [
      { label: 'Chất liệu', value: 'PBT' },
      { label: 'Profile', value: 'Cherry' },
      { label: 'In chữ', value: 'Dye-sublimation' },
      { label: 'Màu sắc', value: 'Trắng / Đen' },
      { label: 'Số lượng', value: '136 nút' },
      { label: 'Tương thích', value: 'MX & clone' }
    ]
  },
  {
    id: 12, cat: 'keycap', label: 'Keycap', emoji: '🔑',
    img: '../assets/img/10.jpg', name: 'Akko Neon LED keycap set',
    price: '420.000đ', badge: 'Sale', badgeClass: 'sale',
    rating: 4.3, reviews: 55, stock: 80,
    description: 'Keycap ABS trong suốt đặc biệt để khoe RGB backlight. Thiết kế tối giản, phù hợp build gaming RGB. Double-shot ABS, profile OEM.',
    specs: [
      { label: 'Chất liệu', value: 'ABS Double-shot' },
      { label: 'Profile', value: 'OEM' },
      { label: 'Đặc điểm', value: 'Trong suốt (RGB shine-through)' },
      { label: 'Số lượng', value: '108 nút' },
      { label: 'Tương thích', value: 'MX & clone' },
      { label: 'Màu sắc', value: 'Trong suốt đen' }
    ]
  },
  {
    id: 13, cat: 'keycap', label: 'Keycap', emoji: '🔑',
    img: '../assets/img/18.webp', name: 'Enjoypbt Cherry Profile Basic',
    price: '350.000đ', badge: null, badgeClass: '',
    rating: 4.5, reviews: 112, stock: 60,
    description: 'Bộ keycap PBT phổ thông giá tốt, màu sắc trung tính dễ phối build. Profile Cherry thấp, gõ êm tay, chữ dye-sub bền màu.',
    specs: [
      { label: 'Chất liệu', value: 'PBT' },
      { label: 'Profile', value: 'Cherry' },
      { label: 'In chữ', value: 'Dye-sublimation' },
      { label: 'Màu sắc', value: 'Xám / Be' },
      { label: 'Số lượng', value: '129 nút' },
      { label: 'Tương thích', value: 'MX & clone' }
    ]
  },

  {
    id: 14, cat: 'mousepad', label: 'Lót chuột', emoji: '🖱️',
    img: '../assets/img/11.jpg', name: 'Deskmat XL Minimalist Dark 900×400',
    price: '320.000đ', badge: 'Mới', badgeClass: 'new',
    rating: 4.5, reviews: 165, stock: 60,
    description: 'Deskmat XL size lớn bao phủ toàn bàn làm việc. Bề mặt vải mịn tối ưu cho cả game lẫn làm việc. Đế cao su chống trượt, cạnh may viền chắc chắn.',
    specs: [
      { label: 'Kích thước', value: '900 x 400 x 3mm' },
      { label: 'Bề mặt', value: 'Vải micro-fiber' },
      { label: 'Đế', value: 'Cao su tự nhiên' },
      { label: 'Cạnh', value: 'May viền' },
      { label: 'Màu sắc', value: 'Đen tối giản' },
      { label: 'Loại', value: 'Deskmat XL' }
    ]
  },
  {
    id: 15, cat: 'mousepad', label: 'Lót chuột', emoji: '🖱️',
    img: '../assets/img/12.jpg', name: 'Artisan FX Zero Soft XL',
    price: '890.000đ', badge: 'Hot', badgeClass: 'hot',
    rating: 4.9, reviews: 88, stock: 10,
    description: 'Lót chuột premium Nhật Bản, bề mặt Soft kiểm soát cực chính xác. Được game thủ esports chuyên nghiệp yêu thích. Xuất xứ Nhật Bản, chất lượng vượt trội.',
    specs: [
      { label: 'Kích thước', value: 'XL — 490 x 420mm' },
      { label: 'Bề mặt', value: 'Artisan FX (Soft)' },
      { label: 'Độ dày', value: '6mm' },
      { label: 'Xuất xứ', value: 'Nhật Bản' },
      { label: 'Loại bề mặt', value: 'Control' },
      { label: 'Màu sắc', value: 'Đen' }
    ]
  },
  {
    id: 16, cat: 'mousepad', label: 'Lót chuột', emoji: '🖱️',
    img: '../assets/img/19.jpg', name: 'Deskmat Compact Speed 400×300',
    price: '180.000đ', badge: null, badgeClass: '',
    rating: 4.4, reviews: 47, stock: 90,
    description: 'Lót chuột size gọn dành cho bàn nhỏ, bề mặt Speed giúp thao tác lướt nhanh. Đế cao su dày chống xô lệch khi chơi game.',
    specs: [
      { label: 'Kích thước', value: '400 x 300 x 2.5mm' },
      { label: 'Bề mặt', value: 'Vải dệt (Speed)' },
      { label: 'Đế', value: 'Cao su' },
      { label: 'Cạnh', value: 'May viền' },
      { label: 'Màu sắc', value: 'Đen' },
      { label: 'Loại', value: 'Deskmat Compact' }
    ]
  },

  {
    id: 17, cat: 'mouse', label: 'Chuột gaming', emoji: '🖱️',
    img: '../assets/img/13.webp', name: 'Logitech G Pro X Superlight 2',
    price: '2.890.000đ', badge: 'Sale', badgeClass: 'sale',
    rating: 4.9, reviews: 512, stock: 20,
    description: 'Chuột gaming không dây siêu nhẹ chỉ 60g. Sensor HERO 2 25K DPI, LIGHTSPEED wireless 1ms. Pin 95 giờ. Được đa số game thủ esports chuyên nghiệp sử dụng.',
    specs: [
      { label: 'Sensor', value: 'HERO 2 — 25.600 DPI' },
      { label: 'Kết nối', value: 'LIGHTSPEED Wireless' },
      { label: 'Trọng lượng', value: '60g' },
      { label: 'Pin', value: '95 giờ' },
      { label: 'Polling rate', value: '1.000 Hz' },
      { label: 'Nút bấm', value: 'Omron 60M lần' }
    ]
  },
  {
    id: 18, cat: 'mouse', label: 'Chuột gaming', emoji: '🖱️',
    img: '../assets/img/14.jpg', name: 'Razer DeathAdder V3 HyperSpeed',
    price: '1.990.000đ', badge: 'Mới', badgeClass: 'new',
    rating: 4.7, reviews: 203, stock: 35,
    description: 'Chuột ergonomic không dây nhẹ 75g, thiết kế cầm tay phải tối ưu. Sensor Focus X 18K DPI, HyperSpeed wireless siêu nhanh. Nút bấm quang học không debounce.',
    specs: [
      { label: 'Sensor', value: 'Focus X — 18.000 DPI' },
      { label: 'Kết nối', value: 'HyperSpeed 2.4GHz' },
      { label: 'Trọng lượng', value: '75g' },
      { label: 'Pin', value: '300 giờ' },
      { label: 'Nút bấm', value: 'Quang học (không debounce)' },
      { label: 'Kiểu cầm', value: 'Ergonomic tay phải' }
    ]
  },
  {
    id: 19, cat: 'mouse', label: 'Chuột gaming', emoji: '🖱️',
    img: '../assets/img/15.jpg', name: 'Pulsar X2H Mini Wireless',
    price: '2.100.000đ', badge: null, badgeClass: '',
    rating: 4.8, reviews: 134, stock: 18,
    description: 'Chuột symmetrical không dây siêu nhẹ 55g. Sensor PAW3395 26K DPI, tương thích cả tay trái lẫn tay phải. Shell Honeycomb giảm trọng lượng tối đa.',
    specs: [
      { label: 'Sensor', value: 'PAW3395 — 26.000 DPI' },
      { label: 'Kết nối', value: '2.4GHz Wireless' },
      { label: 'Trọng lượng', value: '55g' },
      { label: 'Pin', value: '70 giờ' },
      { label: 'Shell', value: 'Honeycomb' },
      { label: 'Kiểu cầm', value: 'Symmetrical (2 tay)' }
    ]
  },
  {
    id: 20, cat: 'mouse', label: 'Chuột gaming', emoji: '🖱️',
    img: '../assets/img/20.avif', name: 'Zowie EC2-C Esports Edition',
    price: '1.450.000đ', badge: 'Hot', badgeClass: 'hot',
    rating: 4.8, reviews: 276, stock: 25,
    description: 'Chuột ergonomic huyền thoại của giới FPS/esports, dáng cầm quen thuộc không đổi qua nhiều thế hệ. Có dây, driverless, plug-and-play tức thì.',
    specs: [
      { label: 'Sensor', value: '3395 — 3.200 DPI' },
      { label: 'Kết nối', value: 'Có dây USB' },
      { label: 'Trọng lượng', value: '73g' },
      { label: 'Driver', value: 'Không cần cài đặt' },
      { label: 'Nút bấm', value: 'Huano' },
      { label: 'Kiểu cầm', value: 'Ergonomic (Claw/Palm)' }
    ]
  }
];

let currentFilter = 'all';

function badgeHTML(p) {
  if (!p.badge) return '';
  const cls = p.badgeClass === 'hot' ? ' hot' : '';
  return '<div class="badge' + cls + '">' + p.badge + '</div>';
}

function thumbHTML(p) {
  if (p.img) {
    return '<img src="' + p.img + '" alt="' + p.name + '" loading="lazy" />';
  }
  return '<span style="font-size:3rem;">' + p.emoji + '</span>';
}

function wishSVG() {
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>' +
    '</svg>';
}

function renderProducts(filter) {
  const grid = document.getElementById('product-grid');
  if (!grid) return;

  currentFilter = filter;
  const list = filter === 'all' ? PRODUCTS : PRODUCTS.filter(function (p) { return p.cat === filter; });

  grid.innerHTML = list.map(function (p) {
    return '' +
      '<div class="product-card" data-cat="' + p.cat + '" onclick="openProductModal(' + p.id + ')">' +
      '<div class="product-thumb">' +
      thumbHTML(p) +
      badgeHTML(p) +
      '</div>' +
      '<div class="product-info">' +
      '<div class="product-cat">' + p.label + '</div>' +
      '<div class="product-name">' + p.name + '</div>' +
      '<div class="product-footer">' +
      '<div class="product-price">' + p.price + '</div>' +
      '<button class="btn-wish" title="Yêu thích" onclick="event.stopPropagation();toggleWish(this,' + p.id + ')">' +
      wishSVG() +
      '</button>' +
      '</div>' +
      '</div>' +
      '</div>';
  }).join('');

  grid.querySelectorAll('.product-card').forEach(function (el, i) {
    el.style.opacity = 0;
    el.style.transform = 'translateY(16px)';
    el.style.transition = 'opacity .3s ease ' + (i * 45) + 'ms, transform .3s ease ' + (i * 45) + 'ms';
    requestAnimationFrame(function () {
      el.style.opacity = 1;
      el.style.transform = 'translateY(0)';
    });
  });
}

const wished = new Set();
function toggleWish(btn, id) {
  if (wished.has(id)) {
    wished.delete(id);
    btn.style.color = '';
    btn.style.borderColor = '';
  } else {
    wished.add(id);
    btn.style.color = '#e53e3e';
    btn.style.borderColor = '#e53e3e';
  }
}

document.addEventListener('DOMContentLoaded', function () {
  const filterRow = document.querySelector('.filter-row');
  if (filterRow) {
    filterRow.addEventListener('click', function (e) {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      filterRow.querySelectorAll('.filter-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      renderProducts(btn.dataset.filter || 'all');
    });
  }
  renderProducts('all');
});

function buildModal() {
  if (document.getElementById('cgg-product-modal')) return;

  const overlay = document.createElement('div');
  overlay.id = 'cgg-product-modal';
  overlay.style.cssText = [
    'position:fixed;inset:0;z-index:9999;',
    'display:flex;align-items:center;justify-content:center;',
    'background:rgba(10,16,40,0.72);',
    'backdrop-filter:blur(6px);',
    'opacity:0;pointer-events:none;',
    'transition:opacity .25s;'
  ].join('');

  overlay.innerHTML = [
    '<div id="cgg-modal-box" style="',
    'background:var(--white,#fff);border-radius:20px;',
    'max-width:680px;width:92%;max-height:90vh;',
    'overflow-y:auto;box-shadow:0 32px 80px rgba(10,16,40,.35);',
    'transform:translateY(30px);transition:transform .3s;',
    'font-family:\'Roboto\',sans-serif;',
    '">',

    '<div id="cgg-modal-thumb" style="',
    'width:100%;height:220px;',
    'background:linear-gradient(135deg,var(--navy,#0f1a3c),var(--navy-mid,#1a2a5e));',
    'border-radius:20px 20px 0 0;',
    'display:flex;align-items:center;justify-content:center;',
    'font-size:5rem;position:relative;overflow:hidden;',
    '"></div>',

    '<div style="padding:28px 32px 32px;">',
    '<div id="cgg-modal-badge" style="margin-bottom:8px;"></div>',
    '<div id="cgg-modal-label" style="',
    'font-size:0.65rem;font-weight:700;letter-spacing:2.5px;',
    'text-transform:uppercase;color:var(--text-light,#8892b8);margin-bottom:6px;',
    '"></div>',
    '<h2 id="cgg-modal-name" style="',
    'font-family:\'Roboto\',sans-serif;font-size:1.5rem;',
    'font-weight:700;color:var(--navy,#0f1a3c);margin-bottom:10px;line-height:1.3;',
    '"></h2>',
    '<div id="cgg-modal-rating" style="margin-bottom:14px;"></div>',
    '<p id="cgg-modal-desc" style="',
    'font-size:0.9rem;color:var(--text-mid,#4a5175);line-height:1.75;margin-bottom:20px;',
    '"></p>',

    '<div style="',
    'background:var(--off-white,#f5f6fa);border-radius:12px;padding:18px 20px;margin-bottom:22px;',
    '">',
    '<div style="font-size:0.7rem;font-weight:800;letter-spacing:2px;',
    'text-transform:uppercase;color:var(--accent,#7b5cfa);margin-bottom:12px;">',
    'Thông số kỹ thuật',
    '</div>',
    '<table id="cgg-modal-specs" style="width:100%;border-collapse:collapse;"></table>',
    '</div>',

    '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">',
    '<div>',
    '<div style="font-size:0.65rem;font-weight:700;letter-spacing:1.5px;',
    'text-transform:uppercase;color:var(--text-light,#8892b8);margin-bottom:3px;">Giá bán</div>',
    '<div id="cgg-modal-price" style="',
    'font-family:\'Roboto\',sans-serif;font-size:2rem;',
    'font-weight:800;color:var(--navy,#0f1a3c);letter-spacing:1px;',
    '"></div>',
    '<div id="cgg-modal-stock" style="font-size:0.72rem;color:#48bb78;font-weight:700;margin-top:3px;"></div>',
    '</div>',
    '<div style="display:flex;gap:10px;">',
    '<button onclick="closeProductModal()" style="',
    'background:var(--off-white,#f5f6fa);color:var(--text-mid,#4a5175);border:1.5px solid var(--border,#c8c3f0);',
    'border-radius:999px;padding:11px 24px;font-family:\'Roboto\',sans-serif;',
    'font-weight:700;font-size:0.82rem;cursor:pointer;',
    '">Đóng</button>',
    '<button style="',
    'background:linear-gradient(135deg,var(--accent,#7b5cfa),var(--accent-2,#a084f7));',
    'color:#fff;border:none;border-radius:999px;',
    'padding:11px 28px;font-family:\'Roboto\',sans-serif;',
    'font-weight:700;font-size:0.82rem;cursor:pointer;',
    'box-shadow:0 6px 20px var(--accent-glow,rgba(123,92,250,.4));',
    '">🛒 Thêm vào giỏ</button>',
    '</div>',
    '</div>',
    '</div>',
    '</div>',

    '<button onclick="closeProductModal()" style="',
    'position:absolute;top:20px;right:24px;',
    'background:rgba(255,255,255,.15);border:none;',
    'color:#fff;font-size:1.4rem;width:38px;height:38px;',
    'border-radius:50%;cursor:pointer;',
    '">&#x2715;</button>'
  ].join('');

  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) closeProductModal();
  });

  document.body.appendChild(overlay);
}

function openProductModal(id) {
  buildModal();
  const p = PRODUCTS.find(function (item) { return item.id === id; });
  if (!p) return;

  const modal = document.getElementById('cgg-product-modal');
  const box = document.getElementById('cgg-modal-box');

  const thumb = document.getElementById('cgg-modal-thumb');
  if (p.img) {
    thumb.style.background = 'var(--navy,#0f1a3c)';
    thumb.innerHTML = '<img src="' + p.img + '" alt="' + p.name + '" style="width:100%;height:100%;object-fit:cover;" />';
  } else {
    thumb.style.background = 'linear-gradient(135deg,var(--navy,#0f1a3c),var(--navy-mid,#1a2a5e))';
    thumb.innerHTML = '<span style="font-size:5rem;">' + p.emoji + '</span>';
  }

  const badgeColorMap = { new: 'var(--accent,#7b5cfa)', hot: '#e53e3e', sale: '#f6ad55' };
  const bColor = badgeColorMap[p.badgeClass] || '';
  const txtColor = p.badgeClass === 'sale' ? 'var(--navy-mid,#1a2a5e)' : '#fff';
  document.getElementById('cgg-modal-badge').innerHTML = p.badge
    ? '<span style="background:' + bColor + ';color:' + txtColor + ';' +
    'font-size:0.62rem;font-weight:800;letter-spacing:2px;' +
    'text-transform:uppercase;padding:4px 14px;border-radius:999px;">' + p.badge + '</span>'
    : '';

  document.getElementById('cgg-modal-label').textContent = p.label;
  document.getElementById('cgg-modal-name').textContent = p.name;
  document.getElementById('cgg-modal-desc').textContent = p.description;
  document.getElementById('cgg-modal-price').textContent = p.price;
  document.getElementById('cgg-modal-stock').textContent =
    p.stock > 10 ? ('✓ Còn hàng (' + p.stock + ' cái)') :
      p.stock > 0 ? ('⚠ Sắp hết — chỉ còn ' + p.stock + ' cái') : '✗ Hết hàng';

  const full = Math.floor(p.rating);
  let stars = '';
  for (let j = 0; j < 5; j++) {
    if (j < full) stars += '★';
    else if (j === full && p.rating % 1 >= 0.5) stars += '½';
    else stars += '☆';
  }
  document.getElementById('cgg-modal-rating').innerHTML =
    '<span style="color:#f6ad55;font-size:1rem;">' + stars + '</span>' +
    '<span style="font-size:0.8rem;color:var(--text-mid,#4a5175);margin-left:6px;">' + p.rating + ' / 5 — ' + p.reviews + ' đánh giá</span>';

  const tbl = document.getElementById('cgg-modal-specs');
  tbl.innerHTML = (p.specs || []).map(function (s, idx) {
    const border = idx < p.specs.length - 1 ? '1px solid var(--border-soft,rgba(200,195,240,.4))' : 'none';
    return '<tr style="border-bottom:' + border + ';">' +
      '<td style="padding:7px 0;font-size:0.78rem;font-weight:700;color:var(--text-light,#8892b8);width:40%;text-transform:uppercase;letter-spacing:.8px;">' + s.label + '</td>' +
      '<td style="padding:7px 0;font-size:0.85rem;font-weight:600;color:var(--navy,#0f1a3c);">' + s.value + '</td>' +
      '</tr>';
  }).join('');

  modal.style.pointerEvents = 'all';
  modal.style.opacity = '1';
  box.style.transform = 'translateY(0)';
  document.body.style.overflow = 'hidden';
}

function closeProductModal() {
  const modal = document.getElementById('cgg-product-modal');
  const box = document.getElementById('cgg-modal-box');
  if (!modal) return;
  modal.style.opacity = '0';
  box.style.transform = 'translateY(30px)';
  modal.style.pointerEvents = 'none';
  document.body.style.overflow = '';
}

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeProductModal();
});
