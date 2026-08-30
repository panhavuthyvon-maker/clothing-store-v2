const express = require('express');
const router = express.Router();
const Setting = require('../models/Setting');

// ទាញយក Links
router.get('/', async (req, res) => {
    try {
        let settings = await Setting.findOne();
        if (!settings) settings = await Setting.create({});
        res.json(settings);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// កែប្រែ Links (Update)
router.post('/', async (req, res) => {
    try {
        let settings = await Setting.findOne();
        if (!settings) {
            settings = new Setting(req.body);
        } else {
            Object.assign(settings, req.body);
        }
        await settings.save();
        res.json({ message: 'កែប្រែ Link ជោគជ័យ!', settings });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;