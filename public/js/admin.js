const token = localStorage.getItem('adminToken');
if (!token) window.location.href = 'login.html';

function logout() {
    // ១. លុប Token ចោល
    localStorage.removeItem('adminToken');
    
    // ២. បញ្ជូនទៅកាន់ index.html (ទំព័រដើមរបស់អ្នក)
    window.location.href = '/index.html';
}

document.getElementById('add-product-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', document.getElementById('p-name').value);
    formData.append('price', document.getElementById('p-price').value);
    formData.append('category', document.getElementById('p-category').value);
    formData.append('stock', document.getElementById('p-stock').value);
    formData.append('sizes', document.getElementById('p-sizes').value);
    formData.append('colors', document.getElementById('p-colors').value);
    formData.append('image', document.getElementById('p-image').files[0]);

    const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: formData
    });

    if (res.ok) {
        alert('បានបន្ថែមទំនិញជោគជ័យ!');
        location.reload();
    } else {
        alert('បន្ថែមទំនិញមិនបានជោគជ័យ');
    }
});

async function loadOrders() {
    const res = await fetch('/api/orders', {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    const orders = await res.json();
    const list = document.getElementById('orders-list');
    list.innerHTML = orders.map(o => `
        <div style="border-bottom: 1px solid var(--card-border); padding: 1rem 0;">
            <p><strong>អតិថិជន:</strong> ${o.customerName} (${o.phone})</p>
            <p><strong>អាសយដ្ឋាន:</strong> ${o.address}</p>
            <p><strong>សរុប:</strong> <span class="price-tag">$${o.totalAmount}</span></p>
        </div>
    `).join('');
}
// Function សម្រាប់ទាញយក និងបង្ហាញបញ្ជីទំនិញ ព្រមទាំងប៊ូតុងលុប
// Function សម្រាប់ទាញយក និងបង្ហាញបញ្ជីទំនិញ ព្រមទាំងប៊ូតុងលុប
async function loadProducts() {
    try {
        const res = await fetch('/api/products');
        const products = await res.json();
        const list = document.getElementById('products-list');

        if (list) {
            list.innerHTML = products.map(p => `
                <div style="border-bottom: 1px solid var(--card-border); padding: 1rem 0; display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <strong>${p.name}</strong> - $${p.price}
                    </div>
                    <button type="button" onclick="deleteProduct('${p._id}')" style="background: #ef4444; color: white; border: none; padding: 0.5rem 1rem; border-radius: 4px; cursor: pointer;">
                        លុប
                    </button>
                </div>
            `).join('');
        }
    } catch (err) {
        console.error(err);
    }
}

// ហៅ Run Function ពេលបើកទំព័រ
loadProducts();
async function deleteProduct(id) {
    if (!confirm("តើអ្នកប្រាកដថាចង់លុបទំនិញនេះមែនទេ?")) return;

    try {
        const res = await fetch(`/api/products/${id}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
            }
        });

        const data = await res.json();

        if (res.ok) {
            alert("លុបទំនិញជោគជ័យ!");
            loadProducts(); // ហៅមកបង្ហាញឡើងវិញដោយមិនបាច់ reload ទំព័រ
        } else {
            alert("លុបមិនបានទេ: " + (data.message || 'មានបញ្ហា'));
        }
    } catch (err) {
        console.error(err);
        alert("មានបញ្ហាក្នុងការផ្ញើ Request");
    }
}
// រក្សាទុក Link ថ្មី
document.getElementById('settings-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const phoneNumber = document.getElementById('phoneNumber').value;
    const telegramLink = document.getElementById('telegramLink').value;
    const facebookLink = document.getElementById('facebookLink').value;

    try {
        const res = await fetch('/api/settings', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ phoneNumber, telegramLink, facebookLink })
        });

        if (res.ok) {
            alert("រក្សាទុក Link ជោគជ័យ!");
        }
    } catch (err) {
        alert("មានបញ្ហាក្នុងការរក្សាទុក");
    }
});

loadSettings();