document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
        const res = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const data = await res.json();

        if (res.ok) {
            // រក្សាទុក Token
            localStorage.setItem('adminToken', data.token);
            // បញ្ជូនទៅកាន់ Admin Dashboard (index.html)
            window.location.href = '/admin/index.html';
        } else {
            alert(data.message || 'Login បរាជ័យ');
        }
    } catch (err) {
        alert('មានបញ្ហាក្នុងការភ្ជាប់ទៅកាន់ Server');
    }
});