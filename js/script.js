let currentFilter = 'all';

const wished = new Set();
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
            <div class="col-12 text-center" style="padding:50px 20px;color:var(--text-light,#8892b8);">
                <div style="font-size:2.5rem;margin-bottom:10px;">🔍</div>
                <p>Không tìm thấy sản phẩm phù hợp với từ khóa "${keyword}".</p>
            </div>`;
        return;
    }

    const badgeHTML = (p) => {
        if (!p.badge) return '';
        const colorMap = { new: 'bg-primary', hot: 'bg-danger', sale: 'bg-warning text-dark' };
        const cls = colorMap[p.badgeClass] || 'bg-secondary';
        return `<span class="badge prod-badge position-absolute top-0 start-0 m-2 ${cls}">${p.badge}</span>`;
    };

    const thumbHTML = (p) => {
        const imgSrc = p.img ? (window.location.pathname.includes('/html/') ? '../' + p.img : p.img) : null;
        if (imgSrc) return `<img src="${imgSrc}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;" />`;
        return `<span style="font-size:3.5rem;">${p.emoji}</span>`;
    };

    const starsHTML = (rating) => {
        const full = Math.floor(rating);
        const half = rating % 1 >= 0.5;
        let s = '';
        for (let i = 0; i < 5; i++) s += i < full ? '★' : (i === full && half ? '½' : '☆');
        return `<span style="color:#f6ad55;font-size:0.75rem;">${s}</span>
                <span style="font-size:0.7rem;color:var(--text-light);margin-left:3px;">(${rating})</span>`;
    };

    grid.innerHTML = list.map(p => `
        <div class="col-6 col-md-4 col-lg-3 product-item" data-cat="${p.cat}">
            <div class="card h-100" onclick="location.href='html/page-chitietsanpham.html?id=${p.id}'" style="cursor:pointer;">
                <div class="card-img-top position-relative" style="overflow:hidden;">
                    ${thumbHTML(p)}
                    ${badgeHTML(p)}
                </div>
                <div class="card-body d-flex flex-column">
                    <div class="prod-cat">${p.label}</div>
                    <h3 class="card-title flex-grow-1">${p.name}</h3>
                    <div style="margin-bottom:8px;">
                        ${starsHTML(p.rating)}
                        <span style="font-size:0.68rem;color:var(--text-light);margin-left:2px;">${p.reviews} đánh giá</span>
                    </div>
                    <div class="d-flex align-items-center justify-content-between mt-auto">
                        <span class="prod-price">${p.price}</span>
                        <button class="btn-wish-sm" title="Yêu thích" onclick="event.stopPropagation();toggleWish(this,${p.id})">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>`).join('');

    const items = grid.querySelectorAll('.col-6');
    items.forEach((el, i) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = `opacity .3s ease ${i * 55}ms, transform .3s ease ${i * 55}ms`;
    });

    void grid.offsetWidth;

    items.forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
    });
};

document.addEventListener('DOMContentLoaded', () => {
    const homeTabs = document.getElementById('home-tabs');
    if (homeTabs) {
        homeTabs.addEventListener('click', (e) => {
            const btn = e.target.closest('.tab-btn');
            if (!btn) return;
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            const searchInput = document.querySelector('.search-input');
            renderProducts(currentFilter, searchInput ? searchInput.value : '');
        });
    }
    renderProducts('all');
});