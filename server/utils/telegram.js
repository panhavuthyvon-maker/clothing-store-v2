const TelegramBot = require('node-telegram-bot-api');

const sendTelegramNotification = async (order) => {
  if (!process.env.TELEGRAM_BOT_TOKEN || !process.env.TELEGRAM_CHAT_ID) return;
  
  const bot = new TelegramBot(process.env.TELEGRAM_BOT_TOKEN, { polling: false });
  
  let itemsList = order.items.map(item => `- ${item.name} (${item.size}/${item.color}) x${item.quantity} = $${item.price * item.quantity}`).join('\n');
  
  const message = `🛍️ **កុម្ម៉ង់ថ្មី (New Order Received)!**\n\n` +
    `👤 **អតិថិជន:** ${order.customerName}\n` +
    `📞 **ទូរស័ព្ទ:** ${order.phone}\n` +
    `📍 **អាសយដ្ឋាន:** ${order.address}\n\n` +
    `📦 **ទំនិញ:**\n${itemsList}\n\n` +
    `💰 **សរុប:** **$${order.totalAmount}**`;

  try {
    await bot.sendMessage(process.env.TELEGRAM_CHAT_ID, message, { parse_mode: 'Markdown' });
  } catch (err) {
    console.error('Telegram notification error:', err);
  }
};

module.exports = sendTelegramNotification;
