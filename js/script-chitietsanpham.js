// ============ TRANG CHI TIẾT SẢN PHẨM ============

const getProductIdFromURL = () => {
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id'), 10);
    return isNaN(id) ? null : id;
};

const starsHTML = (rating) => {
    const full = Math.floor(rating);
    return Array.from({ length: 5 }, (_, j) => j < full ? '★' : (j === full && rating % 1 >= 0.5 ? '½' : '☆')).join('');
};

const badgeColor = (cls) => ({ new: 'var(--accent)', hot: '#e53e3e', sale: '#f6ad55' }[cls] || 'var(--accent)');

const resolveImgSrc = (img) => img ? (window.location.pathname.includes('/html/') ? '../' + img : img) : null;

const renderBreadcrumb = (p) => {
    const el = document.getElementById('breadcrumb');
    if (!el) return;
    el.innerHTML = `
        <a href="../index.html">Trang chủ</a>
        <span class="crumb-sep">/</span>
        <a href="page-sanpham.html">Sản phẩm</a>
        <span class="crumb-sep">/</span>
        <a href="page-sanpham.html?cat=${p.cat}">${p.label}</a>
        <span class="crumb-sep">/</span>
        <span class="crumb-current">${p.name}</span>
    `;
};

const renderDetail = (p) => {
    document.title = `CGG — ${p.name}`;

    const thumb = document.getElementById('detail-thumb');
    const imgSrc = resolveImgSrc(p.img);
    thumb.innerHTML = imgSrc ? `<img src="${imgSrc}" alt="${p.name}" />` : `<span class="detail-emoji">${p.emoji}</span>`;

    const badgeEl = document.getElementById('detail-badge');
    badgeEl.innerHTML = p.badge
        ? `<span class="detail-badge" style="background:${badgeColor(p.badgeClass)}; color:${p.badgeClass === 'sale' ? 'var(--navy-mid)' : '#fff'};">${p.badge}</span>`
        : '';

    document.getElementById('detail-cat').textContent = p.label;
    document.getElementById('detail-name').textContent = p.name;
    document.getElementById('detail-rating').innerHTML = `
        <span class="stars">${starsHTML(p.rating)}</span>
        <span class="rating-num">${p.rating}/5</span>
        <span class="rating-reviews">(${p.reviews} đánh giá)</span>
    `;
    document.getElementById('detail-price').textContent = p.price;
    document.getElementById('detail-desc').textContent = p.description;

    const stockEl = document.getElementById('detail-stock');
    if (p.stock > 10) {
        stockEl.textContent = `✓ Còn hàng (${p.stock} sản phẩm)`;
        stockEl.className = 'detail-stock in-stock';
    } else if (p.stock > 0) {
        stockEl.textContent = `⚠ Sắp hết hàng — chỉ còn ${p.stock} sản phẩm`;
        stockEl.className = 'detail-stock low-stock';
    } else {
        stockEl.textContent = '✗ Hết hàng';
        stockEl.className = 'detail-stock out-stock';
    }

    const specsEl = document.getElementById('detail-specs');
    specsEl.innerHTML = (p.specs || []).map(s => `
        <tr><td class="spec-label">${s.label}</td><td class="spec-value">${s.value}</td></tr>
    `).join('');

    renderBreadcrumb(p);
    renderRelated(p);
};

const relatedCardHTML = (p) => {
    const badge = p.badge ? `<div class="badge${p.badgeClass === 'hot' ? ' hot' : ''}">${p.badge}</div>` : '';
    const imgSrc = resolveImgSrc(p.img);
    const thumb = imgSrc ? `<img src="${imgSrc}" alt="${p.name}" loading="lazy" />` : `<span style="font-size:3rem;">${p.emoji}</span>`;

    return `
        <div class="product-card" onclick="goToProduct(${p.id})">
            <div class="product-thumb">${thumb}${badge}</div>
            <div class="product-info">
                <div class="product-cat">${p.label}</div>
                <div class="product-name">${p.name}</div>
                <div class="product-footer">
                    <div class="product-price">${p.price}</div>
                </div>
            </div>
        </div>
    `;
};

const renderRelated = (current) => {
    const grid = document.getElementById('related-grid');
    const section = document.getElementById('related-section');
    if (!grid) return;

    let related = PRODUCTS.filter(p => p.cat === current.cat && p.id !== current.id);
    if (related.length < 4) {
        const extra = PRODUCTS.filter(p => p.cat !== current.cat && !related.includes(p) && p.id !== current.id);
        related = related.concat(extra);
    }
    related = related.slice(0, 4);

    if (!related.length) {
        section.style.display = 'none';
        return;
    }

    grid.innerHTML = related.map(relatedCardHTML).join('');
};

const goToProduct = (id) => {
    window.location.href = `page-chitietsanpham.html?id=${id}`;
    window.scrollTo(0, 0);
};

let qty = 1;
window.changeQty = (delta) => {
    qty = Math.max(1, qty + delta);
    document.getElementById('qty-value').textContent = qty;
};

const initPage = () => {
    const id = getProductIdFromURL();
    const p = PRODUCTS.find(item => item.id === id);
    const notFound = document.getElementById('not-found');
    const detailWrap = document.getElementById('detail-wrap');

    if (!p) {
        if (notFound) notFound.style.display = 'block';
        if (detailWrap) detailWrap.style.display = 'none';
        return;
    }

    renderDetail(p);
};

document.addEventListener('DOMContentLoaded', initPage);