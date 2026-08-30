async function loadProducts() {
    const res = await fetch('/api/products');
    const products = await res.json();
    const container = document.getElementById('product-container');
    if (products.length === 0) {
        container.innerHTML = '<p style="color:var(--text-muted); grid-column:1/-1; text-align:center;">ពុំទាន់មានទំនិញនៅឡើយទេ</p>';
        return;
    }
    container.innerHTML = products.map(p => `
        <div class="product-card">
            <img src="${p.imageUrl || 'https://via.placeholder.com/300'}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p style="color: var(--text-muted); font-size: 0.9rem; margin: 0.5rem 0;">${p.category}</p>
            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 1rem;">
                <span class="price-tag">$${p.price}</span>
                <a href="product.html?id=${p._id}" class="btn-cool">មើលលម្អិត</a>
            </div>
        </div>
    `).join('');
}
loadProducts();
