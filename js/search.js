function searchProducts() {
    const input = document.querySelector('.search-input');
    if (!input) return;
    if (typeof renderProducts === 'function') {
        const filter = typeof currentFilter !== 'undefined' ? currentFilter : 'all';
        renderProducts(filter, input.value);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const searchInputs = document.querySelectorAll('.search-input');
    searchInputs.forEach(input => {
        input.addEventListener('keyup', searchProducts);
    });
});