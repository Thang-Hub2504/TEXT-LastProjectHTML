const buildModal = () => {
    if (document.getElementById('cgg-product-modal')) return;

    const overlay = document.createElement('div');
    overlay.id = 'cgg-product-modal';
    overlay.style.cssText = `
        position: fixed; inset: 0; z-index: 9999;
        display: flex; align-items: center; justify-content: center;
        background: rgba(10,16,40,0.72); backdrop-filter: blur(6px);
        opacity: 0; pointer-events: none; transition: opacity .25s;
    `;

    overlay.innerHTML = `
        <div id="cgg-modal-box" style="background:#fff;border-radius:20px;max-width:680px;width:92%;max-height:90vh;overflow-y:auto;box-shadow:0 32px 80px rgba(10,16,40,.35);transform:translateY(30px);transition:transform .3s;font-family:Calibri,Raleway,sans-serif;">
            <div id="cgg-modal-thumb" style="width:100%;height:220px;background:linear-gradient(135deg,#0f1a3c,#1a2a5e);border-radius:20px 20px 0 0;display:flex;align-items:center;justify-content:center;font-size:5rem;position:relative;overflow:hidden;"></div>
            <div style="padding:28px 32px 32px;">
                <div id="cgg-modal-badge" style="margin-bottom:8px;"></div>
                <div id="cgg-modal-label" style="font-size:0.65rem;font-weight:700;letter-spacing:2.5px;text-transform:uppercase;color:#8892b8;margin-bottom:6px;"></div>
                <h2 id="cgg-modal-name" style="font-family:Calibri,sans-serif;font-size:1.5rem;font-weight:700;color:#0f1a3c;margin-bottom:10px;line-height:1.3;"></h2>
                <div id="cgg-modal-rating" style="margin-bottom:14px;"></div>
                <p id="cgg-modal-desc" style="font-size:0.9rem;color:#4a5175;line-height:1.75;margin-bottom:20px;"></p>
                <div style="background:#f5f6fa;border-radius:12px;padding:18px 20px;margin-bottom:22px;">
                    <div style="font-size:0.7rem;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:#7b5cfa;margin-bottom:12px;">Thông số kỹ thuật</div>
                    <table id="cgg-modal-specs" style="width:100%;border-collapse:collapse;"></table>
                </div>
                <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
                    <div>
                        <div style="font-size:0.65rem;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#8892b8;margin-bottom:3px;">Giá bán</div>
                        <div id="cgg-modal-price" style="font-family:Calibri,sans-serif;font-size:2rem;font-weight:800;color:#0f1a3c;letter-spacing:1px;"></div>
                        <div id="cgg-modal-stock" style="font-size:0.72rem;color:#48bb78;font-weight:700;margin-top:3px;"></div>
                    </div>
                    <div style="display:flex;gap:10px;">
                        <button onclick="closeProductModal()" style="background:#f5f6fa;color:#4a5175;border:1.5px solid #c8c3f0;border-radius:999px;padding:11px 24px;font-family:Calibri,sans-serif;font-weight:700;font-size:0.82rem;cursor:pointer;">Đóng</button>
                        <button style="background:linear-gradient(135deg,#7b5cfa,#a084f7);color:#fff;border:none;border-radius:999px;padding:11px 28px;font-family:Calibri,sans-serif;font-weight:700;font-size:0.82rem;cursor:pointer;box-shadow:0 6px 20px rgba(123,92,250,.4);">🛒 Thêm vào giỏ</button>
                    </div>
                </div>
            </div>
        </div>
        <button onclick="closeProductModal()" style="position:absolute;top:20px;right:24px;background:rgba(255,255,255,.15);border:none;color:#fff;font-size:1.4rem;width:38px;height:38px;border-radius:50%;cursor:pointer;">&#x2715;</button>
    `;

    overlay.addEventListener('click', e => {
        if (e.target === overlay) closeProductModal();
    });

    document.body.appendChild(overlay);
};

const openProductModal = (id) => {
    buildModal();
    const p = PRODUCTS.find(item => item.id === id);
    if (!p) return;

    const modal = document.getElementById('cgg-product-modal');
    const box = document.getElementById('cgg-modal-box');
    const thumb = document.getElementById('cgg-modal-thumb');

    if (p.img) {
        const imgSrc = p.img.startsWith('assets') ? (window.location.pathname.includes('/html/') ? '../' + p.img : p.img) : p.img;
        thumb.style.background = '#0f1a3c';
        thumb.innerHTML = \`<img src="\${imgSrc}" alt="\${p.name}" style="width:100%;height:100%;object-fit:cover;" />\`;
    } else {
        thumb.style.background = 'linear-gradient(135deg,#0f1a3c,#1a2a5e)';
        thumb.innerHTML = \`<span style="font-size:5rem;">\${p.emoji}</span>\`;
    }

    const badgeColorMap = { new: '#7b5cfa', hot: '#e53e3e', sale: '#f6ad55' };
    const bColor = badgeColorMap[p.badgeClass] || '';
    const txtColor = p.badgeClass === 'sale' ? '#1a2a5e' : '#fff';
    
    document.getElementById('cgg-modal-badge').innerHTML = p.badge
        ? \`<span style="background:\${bColor};color:\${txtColor};font-size:0.62rem;font-weight:800;letter-spacing:2px;text-transform:uppercase;padding:4px 14px;border-radius:999px;">\${p.badge}</span>\`
        : '';

    document.getElementById('cgg-modal-label').textContent = p.label;
    document.getElementById('cgg-modal-name').textContent = p.name;
    document.getElementById('cgg-modal-desc').textContent = p.description;
    document.getElementById('cgg-modal-price').textContent = p.price;
    document.getElementById('cgg-modal-stock').textContent = p.stock > 10 ? \`✓ Còn hàng (\${p.stock} cái)\` : (p.stock > 0 ? \`⚠ Sắp hết — chỉ còn \${p.stock} cái\` : '✗ Hết hàng');

    const full = Math.floor(p.rating);
    const stars = Array.from({ length: 5 }, (_, j) => j < full ? '★' : (j === full && p.rating % 1 >= 0.5 ? '½' : '☆')).join('');
    
    document.getElementById('cgg-modal-rating').innerHTML = \`
        <span style="color:#f6ad55;font-size:1rem;">\${stars}</span>
        <span style="font-size:0.8rem;color:#4a5175;margin-left:6px;">\${p.rating} / 5 — \${p.reviews} đánh giá</span>
    \`;

    document.getElementById('cgg-modal-specs').innerHTML = (p.specs || []).map((s, idx) => {
        const border = idx < p.specs.length - 1 ? '1px solid rgba(200,195,240,.4)' : 'none';
        return \`<tr style="border-bottom:\${border};">
            <td style="padding:7px 0;font-size:0.78rem;font-weight:700;color:#8892b8;width:40%;text-transform:uppercase;letter-spacing:.8px;">\${s.label}</td>
            <td style="padding:7px 0;font-size:0.85rem;font-weight:600;color:#0f1a3c;">\${s.value}</td>
        </tr>\`;
    }).join('');

    modal.style.pointerEvents = 'all';
    modal.style.opacity = '1';
    box.style.transform = 'translateY(0)';
    document.body.style.overflow = 'hidden';
};

const closeProductModal = () => {
    const modal = document.getElementById('cgg-product-modal');
    const box = document.getElementById('cgg-modal-box');
    if (!modal) return;
    modal.style.opacity = '0';
    box.style.transform = 'translateY(30px)';
    modal.style.pointerEvents = 'none';
    document.body.style.overflow = '';
};

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeProductModal();
});
