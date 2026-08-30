require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

// Serve Static Uploads & Public
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));
app.use(express.static(path.join(__dirname, '../public')));

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));

// Import Product Model
const Product = require('./models/Product'); // ពិនិត្យមើលឈ្មោះ path ឱ្យត្រូវជាមួយ model របស់អ្នក

// DELETE Product តាម ID
app.delete('/api/products/:id', async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.json({ message: 'លុបទំនិញជោគជ័យ!' });
    } catch (error) {
        res.status(500).json({ message: 'មិនអាចលុបបានទេ' });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🔥 Server running on port ${PORT}`));
const path = require('path');

// កំណត់ static folder
app.use(express.static(path.join(__dirname, 'public')));

// បន្ថែម Router នេះដើម្បីធានាថាពេលចូល root (/) វាទៅបើក index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});
const path = require('path');

// កំណត់ static folder សម្រាប់ public
app.use(express.static(path.join(__dirname, 'public')));

// ធានាថា ពេលចូល localhost:5000/ វានឹងទៅបើក index.html ដាច់ខាត
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});


