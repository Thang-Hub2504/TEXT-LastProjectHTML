let currentFilter = 'all';
const wished = new Set();

const goToProductDetail = (id) => {
    window.location.href = `page-chitietsanpham.html?id=${id}`;
};

const toggleWish = (btn, id) => {
    if (wished.has(id)) {
        wished.delete(id);
        btn.style.color = '';
        btn.style.borderColor = '';
    } else {
        wished.add(id);
        btn.style.color = '#e53e3e';
        btn.style.borderColor = '#e53e3e';
    }
};

const badgeHTML = (p) => {
    if (!p.badge) return '';
    const cls = p.badgeClass === 'hot' ? ' hot' : '';
    return `<div class="badge${cls}">${p.badge}</div>`;
};

const thumbHTML = (p) => {
    const imgSrc = p.img ? (window.location.pathname.includes('/html/') ? '../' + p.img : p.img) : null;
    if (imgSrc) return `<img src="${imgSrc}" alt="${p.name}" loading="lazy" />`;
    return `<span style="font-size:3rem;">${p.emoji}</span>`;
};

const wishSVG = () => `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
    </svg>`;

const renderProducts = (filter, keyword = '') => {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    currentFilter = filter;
    const kw = keyword.trim().toUpperCase();

    const list = PRODUCTS.filter(p => {
        const matchCat = filter === 'all' || p.cat === filter;
        const matchKw = !kw || p.name.toUpperCase().indexOf(kw) > -1;
        return matchCat && matchKw;
    });

    if (!list.length) {
        grid.innerHTML = `
            <div class="search-empty" style="grid-column:1/-1;text-align:center;padding:50px 20px;color:var(--text-light,#8892b8);">
                <div style="font-size:2.5rem;margin-bottom:10px;">🔍</div>
                <p>Không tìm thấy sản phẩm phù hợp với từ khóa "${keyword}".</p>
            </div>`;
        return;
    }

    grid.innerHTML = list.map(p => `
        <div class="product-card" data-cat="${p.cat}" onclick="goToProductDetail(${p.id})">
            <div class="product-thumb">
                ${thumbHTML(p)}
                ${badgeHTML(p)}
            </div>
            <div class="product-info">
                <div class="product-cat">${p.label}</div>
                <div class="product-name">${p.name}</div>
                <div class="product-footer">
                    <div class="product-price">${p.price}</div>
                    <button class="btn-wish" title="Yêu thích" onclick="event.stopPropagation();toggleWish(this,${p.id})">
                        ${wishSVG()}
                    </button>
                </div>
            </div>
        </div>`).join('');

    const items = grid.querySelectorAll('.product-card');
    items.forEach((el, i) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(16px)';
        el.style.transition = `opacity .3s ease ${i * 45}ms, transform .3s ease ${i * 45}ms`;
    });

    void grid.offsetWidth;

    items.forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
    });
};

document.addEventListener('DOMContentLoaded', () => {
    const filterRow = document.querySelector('.filter-row');
    if (filterRow) {
        filterRow.addEventListener('click', (e) => {
            const btn = e.target.closest('.filter-btn');
            if (!btn) return;
            filterRow.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const searchInput = document.querySelector('.search-input');
            renderProducts(btn.dataset.filter || 'all', searchInput ? searchInput.value : '');
        });
    }
    renderProducts('all');
});