const urlParams = new URLSearchParams(window.location.search);
const id = urlParams.get('id');

async function fetchProduct() {
    const res = await fetch(`/api/products/${id}`);
    const p = await res.json();
    document.getElementById('product-detail').innerHTML = `
        <div class="card" style="display: flex; gap: 2rem; flex-wrap: wrap;">
            <img src="${p.imageUrl}" style="max-width: 400px; width:100%; border-radius:12px;">
            <div style="flex: 1;">
                <h2>${p.name}</h2>
                <p class="price-tag" style="margin: 1rem 0;">$${p.price}</p>
                <p style="color: var(--text-muted); margin-bottom: 1rem;">${p.description || 'គ្មានការពិពណ៌នា'}</p>
                <p><strong>ទំហំដែលមាន:</strong> ${p.sizes.join(', ') || 'N/A'}</p>
                <p style="margin-top:0.5rem;"><strong>ពណ៌ដែលមាន:</strong> ${p.colors.join(', ') || 'N/A'}</p>
                <button onclick="addToCart('${p._id}', '${p.name}', ${p.price})" class="btn-cool" style="margin-top: 2rem; width:100%;">
                    បន្ថែមទៅកន្ត្រក 🛒
                </button>
            </div>
        </div>
    `;
}
function addToCart(id, name, price) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cart.push({ id, name, price, quantity: 1 });
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('បានបន្ថែមទៅកន្ត្រកទំនិញ!');
    window.location.href = 'checkout.html';
}
fetchProduct();
