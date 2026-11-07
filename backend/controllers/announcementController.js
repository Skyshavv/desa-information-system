
const {
  sendTelegramMessage,
} = require("../services/telegramService");

const db = require("../config/database");

// Mengamankan teks untuk format HTML Telegram
const escapeHtml = (text = "") => {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
};

// Mengambil semua pengumuman untuk admin
const getAllAnnouncements = async (req, res) => {
  try {
    const result = await db.query(
      `SELECT * FROM announcements
       ORDER BY created_at DESC`
    );

    res.json({
      success: true,
      data: result.rows,
    });
  } catch (error) {
    console.error("Get announcements error:", error);

    res.status(500).json({
      success: false,
      message: "Gagal mengambil data pengumuman.",
    });
  }
};

// Menambahkan pengumuman
const createAnnouncement = async (req, res) => {
  try {
    const {
      title,
      category,
      description,
      priority,
      status,
      date,
    } = req.body;

    if (!title || !category || !description || !date) {
      return res.status(400).json({
        success: false,
        message: "Judul, kategori, tanggal, dan deskripsi wajib diisi.",
      });
    }

    const announcementStatus = status || "draft";
    const announcementPriority = priority || "Normal";

    if (!["draft", "published"].includes(announcementStatus)) {
      return res.status(400).json({
        success: false,
        message: "Status pengumuman tidak valid.",
      });
    }

    if (!["Normal", "Penting"].includes(announcementPriority)) {
      return res.status(400).json({
        success: false,
        message: "Prioritas pengumuman tidak valid.",
      });
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return res.status(400).json({
        success: false,
        message: "Format tanggal tidak valid.",
      });
    }

    const publishedAt =
      announcementStatus === "published" ? new Date() : null;

    const result = await db.query(
      `INSERT INTO announcements
       (
         admin_id,
         title,
         category,
         description,
         announcement_date,
         priority,
         status,
         published_at
       )
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING id`,
      [
        req.admin.id,
        title,
        category,
        description,
        date,
        announcementPriority,
        announcementStatus,
        publishedAt,
      ]
    );

    // Kirim notifikasi jika pengumuman diterbitkan
    if (announcementStatus === "published") {
      try {
        const message = `
<b>📢 PENGUMUMAN PENTING</b>

<b>${escapeHtml(title)}</b>

📂 Kategori: ${escapeHtml(category)}
📅 Tanggal: ${escapeHtml(date)}

${escapeHtml(description)}

<i>Informasi resmi dari Sistem Informasi Desa.</i>
`;

        await sendTelegramMessage(message);
      } catch (telegramError) {
        console.error(
          "Pengumuman tersimpan, tetapi notifikasi Telegram gagal dikirim.",
          telegramError
        );
      }
    }

    res.status(201).json({
      success: true,
      message: "Pengumuman berhasil ditambahkan.",
      id: result.rows[0].id,
    });
  } catch (error) {
    console.error("Create announcement error:", error);

    res.status(500).json({
      success: false,
      message: "Gagal menambahkan pengumuman.",
    });
  }
};

// Mengedit pengumuman
const updateAnnouncement = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      title,
      category,
      description,
      priority,
      status,
      date,
    } = req.body;

    if (!title || !category || !description || !date) {
      return res.status(400).json({
        success: false,
        message: "Judul, kategori, tanggal, dan deskripsi wajib diisi.",
      });
    }

    if (
      !["Normal", "Penting"].includes(priority || "Normal") ||
      !["draft", "published"].includes(status)
    ) {
      return res.status(400).json({
        success: false,
        message: "Prioritas atau status tidak valid.",
      });
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return res.status(400).json({
        success: false,
        message: "Format tanggal tidak valid.",
      });
    }

    // Memeriksa apakah pengumuman tersedia
    const existing = await db.query(
      `SELECT id, title, category, description,
              priority, status, published_at
       FROM announcements
       WHERE id = $1`,
      [id]
    );

    if (existing.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Pengumuman tidak ditemukan.",
      });
    }

    const previousAnnouncement = existing.rows[0];

    const shouldSendTelegram =
      status === "published" &&
      previousAnnouncement.status !== "published";

    const publishedAt =
      status === "draft"
        ? null
        : previousAnnouncement.published_at || new Date();

    await db.query(
      `UPDATE announcements
       SET
         title = $1,
         category = $2,
         description = $3,
         announcement_date = $4,
         priority = $5,
         status = $6,
         published_at = $7
       WHERE id = $8`,
      [
        title,
        category,
        description,
        date,
        priority || "Normal",
        status,
        publishedAt,
        id,
      ]
    );

    // Kirim notifikasi jika pengumuman berubah menjadi published
    if (shouldSendTelegram) {
      try {
        const message = `
<b>📢 PENGUMUMAN PENTING</b>

<b>${escapeHtml(title)}</b>

📂 Kategori: ${escapeHtml(category)}
📅 Tanggal: ${escapeHtml(date)}

${escapeHtml(description)}

<i>Informasi resmi dari Sistem Informasi Desa.</i>
`;

        await sendTelegramMessage(message);
      } catch (telegramError) {
        console.error(
          "Pengumuman berhasil diperbarui, tetapi notifikasi Telegram gagal dikirim.",
          telegramError
        );
      }
    }

    res.json({
      success: true,
      message: "Pengumuman berhasil diperbarui.",
    });
  } catch (error) {
    console.error("Update announcement error:", error);

    res.status(500).json({
      success: false,
      message: "Gagal memperbarui pengumuman.",
    });
  }
};

// Menghapus pengumuman
const deleteAnnouncement = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await db.query(
      "DELETE FROM announcements WHERE id = $1",
      [id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "Pengumuman tidak ditemukan.",
      });
    }

    res.json({
      success: true,
      message: "Pengumuman berhasil dihapus.",
    });
  } catch (error) {
    console.error("Delete announcement error:", error);

    res.status(500).json({
      success: false,
      message: "Gagal menghapus pengumuman.",
    });
  }
};

module.exports = {
  getAllAnnouncements,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
};
