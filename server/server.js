const express = require('express');
const connectDB = require('./config/db');
const app = express();

connectDB();

app.use(express.json());

// Serve Static Uploads & Public
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));
app.use(express.static(path.join(__dirname, '../public')));

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));

// Import Product Model
const Product = require('./models/Product');

// DELETE Product តាម ID
app.delete('/api/products/:id', async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.json({ message: 'លុបទំនិញជោគជ័យ!' });
    } catch (error) {
        res.status(500).json({ message: 'មិនអាចលុបទំនិញទេ' });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🔥 Server running on port ${PORT}`));

const path = require('path');

// កំណត់ static folder និង route សម្រាប់ frontend
app.use(express.static(path.join(__dirname, '../public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../public', 'index.html'));
});