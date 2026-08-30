const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const sendTelegramNotification = require('../utils/telegram');
const { protect } = require('../middleware/auth');

router.post('/', async (req, res) => {
  const { customerName, phone, address, items, totalAmount } = req.body;
  try {
    const order = new Order({ customerName, phone, address, items, totalAmount });
    const createdOrder = await order.save();
    await sendTelegramNotification(createdOrder);
    res.status(201).json(createdOrder);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.get('/', protect, async (req, res) => {
  const orders = await Order.find({}).sort({ createdAt: -1 });
  res.json(orders);
});

module.exports = router;
