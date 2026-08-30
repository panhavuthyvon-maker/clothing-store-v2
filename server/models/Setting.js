const mongoose = require('mongoose');

const settingSchema = new mongoose.Schema({
    facebookLink: { type: String, default: '' },
    telegramLink: { type: String, default: '' },
    phoneNumber: { type: String, default: '' }
});

module.exports = mongoose.model('Setting', settingSchema);