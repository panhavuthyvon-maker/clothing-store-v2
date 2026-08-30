const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const Product = require('../models/Product');
const { protect } = require('../middleware/auth');

const storage = multer.diskStorage({
  destination(req, file, cb) { cb(null, 'uploads/'); },
  filename(req, file, cb) { cb(null, `${Date.now()}${path.extname(file.originalname)}`); }
});
const upload = multer({ storage });

router.get('/', async (req, res) => {
  const products = await Product.find({});
  res.json(products);
});

router.get('/:id', async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (product) res.json(product);
  else res.status(404).json({ message: 'រកមិនឃើញទំនិញ' });
});

router.post('/', protect, upload.single('image'), async (req, res) => {
  const { name, description, price, sizes, colors, category, stock } = req.body;
  try {
    const product = new Product({
      name, description, price,
      sizes: sizes ? sizes.split(',') : [],
      colors: colors ? colors.split(',') : [],
      category, stock,
      imageUrl: req.file ? `/uploads/${req.file.filename}` : ''
    });
    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
// Route សម្រាប់លុបទំនិញតាម ID
router.delete('/:id', async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.json({ message: 'លុបទំនិញជោគជ័យ!' });
    } catch (error) {
        res.status(500).json({ message: 'មិនអាចលុបបានទេ' });
    }
});