require("dotenv").config();

const {
  sendTelegramMessage,
} = require("./services/telegramService");

async function testTelegram() {
  try {
    await sendTelegramMessage(
      "Halo! 👋\n\nBot Informasi Desa berhasil terhubung dengan backend."
    );

    console.log("Pengujian selesai.");
  } catch (error) {
    console.log("Pengujian gagal.");
  }
}

testTelegram();