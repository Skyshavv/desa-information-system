
const axios = require("axios");

const escapeHtml = (text = "") => {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
};

const sendTelegramMessage = async (message) => {
  try {
    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!botToken || !chatId) {
      throw new Error("Telegram Bot Token atau Chat ID belum dikonfigurasi.");
    }

    const response = await axios.post(
  `https://api.telegram.org/bot${botToken}/sendMessage`,
  {
    chat_id: chatId,
    text: message,
    parse_mode: "HTML",
  }
);

    console.log("Notifikasi Telegram berhasil dikirim.");

    return response.data;
  } catch (error) {
    console.error(
      "Gagal mengirim notifikasi Telegram:",
      error.response?.data || error.message
    );

    throw error;
  }
};

module.exports = { sendTelegramMessage };
