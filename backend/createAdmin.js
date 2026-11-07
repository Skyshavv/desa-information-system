
require("dotenv").config();

const bcrypt = require("bcryptjs");
const db = require("./config/database");

async function createAdmin() {
  try {
    const name = process.env.ADMIN_NAME;
    const username = process.env.ADMIN_USERNAME;
    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;

    if (!name || !username || !email || !password) {
      throw new Error("Konfigurasi akun admin belum lengkap di .env");
    }

    const existing = await db.query(
      "SELECT id FROM admins WHERE username = $1 OR email = $2",
      [username, email]
    );

    if (existing.rows.length > 0) {
      console.log("Admin dengan username atau email tersebut sudah ada.");
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    await db.query(
      `INSERT INTO admins (name, username, email, password)
       VALUES ($1, $2, $3, $4)`,
      [name, username, email, hashedPassword]
    );

    console.log("Akun admin berhasil dibuat!");
  } catch (error) {
    console.error("Gagal membuat admin:", error.message);
  } finally {
    await db.end();
  }
}

createAdmin();
