document.getElementById('checkout-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    if (cart.length === 0) return alert('កន្ត្រកទំនិញរបស់អ្នកនៅទទេ!');

    const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const payload = {
        customerName: document.getElementById('name').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        items: cart,
        totalAmount
    };

    const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });

    if (res.ok) {
        alert('🎉 ការកុម្ម៉ង់បានជោគជ័យ! យើងខ្ញុំនឹងទាក់ទងទៅឆាប់ៗ');
        localStorage.removeItem('cart');
        window.location.href = 'index.html';
    } else {
        alert('មានបញ្ហាក្នុងការផ្ញើការកុម្ម៉ង់');
    }
});
