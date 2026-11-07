
const db = require("../config/database");

const {
  sendTelegramMessage,
} = require("../services/telegramService");

// Mengamankan teks untuk format HTML Telegram
const escapeHtml = (text = "") => {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
};

// Mengubah status database menjadi bahasa Indonesia
const statusToIndonesian = (status) => {
  const statusMap = {
    upcoming: "Akan Datang",
    ongoing: "Sedang Berlangsung",
    completed: "Selesai",
    cancelled: "Dibatalkan",
  };

  return statusMap[status] || status;
};

// Mengirim notifikasi kegiatan ke Telegram
const notifyTelegram = async (activity) => {
  try {
    const message = `
<b>📢 INFORMASI KEGIATAN DESA</b>

<b>${escapeHtml(activity.title)}</b>

📂 Kategori: ${escapeHtml(activity.category)}
📍 Lokasi: ${escapeHtml(activity.location)}
📅 Tanggal: ${escapeHtml(activity.date)}
📌 Status: ${escapeHtml(statusToIndonesian(activity.status))}

📝 Deskripsi:
${escapeHtml(activity.description)}

<i>Informasi resmi dari Sistem Informasi Desa.</i>
    `.trim();

    await sendTelegramMessage(message);

    console.log("Notifikasi kegiatan berhasil dikirim ke Telegram.");
  } catch (error) {
    console.error(
      "Kegiatan tersimpan, tetapi notifikasi Telegram gagal dikirim:",
      error.response?.data || error.message
    );
  }
};

// Mengambil seluruh kegiatan
const getAllActivities = async (req, res) => {
  try {
    const result = await db.query(`
      SELECT
        id,
        admin_id,
        title,
        category,
        description,
        location,
        image,
        TO_CHAR(start_date, 'YYYY-MM-DD') AS start_date,
        TO_CHAR(end_date, 'YYYY-MM-DD') AS end_date,
        status,
        created_at,
        updated_at
      FROM activities
      ORDER BY start_date DESC
    `);

    res.status(200).json({
      success: true,
      data: result.rows,
    });
  } catch (error) {
    console.error("Gagal mengambil kegiatan:", error);

    res.status(500).json({
      success: false,
      message: "Gagal mengambil data kegiatan.",
    });
  }
};

// Menambahkan kegiatan
const createActivity = async (req, res) => {
  try {
    const {
      title,
      category,
      description,
      location,
      date,
      status,
    } = req.body;

    if (!title || !category || !description || !location || !date) {
      return res.status(400).json({
        success: false,
        message: "Semua data wajib diisi.",
      });
    }

    // Pemetaan status
    const statusMap = {
      "Akan Datang": "upcoming",
      "Sedang Berlangsung": "ongoing",
      "Selesai": "completed",
      "Dibatalkan": "cancelled",
    };

    const dbStatus = statusMap[status];

    if (!dbStatus) {
      return res.status(400).json({
        success: false,
        message: "Status kegiatan tidak valid.",
      });
    }

    // Simpan kegiatan ke database
    const result = await db.query(
      `INSERT INTO activities
       (
         admin_id,
         title,
         category,
         description,
         location,
         start_date,
         status
       )
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING id`,
      [
        req.admin?.id || null,
        title,
        category,
        description,
        location,
        `${date} 00:00:00`,
        dbStatus,
      ]
    );

    // Kirim notifikasi setiap ada kegiatan baru
    await notifyTelegram({
      title,
      category,
      description,
      location,
      date,
      status: dbStatus,
    });

    res.status(201).json({
      success: true,
      message: "Kegiatan berhasil ditambahkan.",
      data: {
        id: result.rows[0].id,
      },
    });
  } catch (error) {
    console.error("Gagal menambahkan kegiatan:", error);

    res.status(500).json({
      success: false,
      message: "Gagal menambahkan kegiatan.",
    });
  }
};

// Memperbarui kegiatan
const updateActivity = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      title,
      category,
      description,
      location,
      date,
      status,
    } = req.body;

    const statusMap = {
      "Akan Datang": "upcoming",
      "Sedang Berlangsung": "ongoing",
      "Selesai": "completed",
      "Dibatalkan": "cancelled",
    };

    const dbStatus = statusMap[status];

    if (
      !title ||
      !category ||
      !description ||
      !location ||
      !date ||
      !dbStatus
    ) {
      return res.status(400).json({
        success: false,
        message: "Data kegiatan tidak lengkap atau tidak valid.",
      });
    }

    // Periksa apakah kegiatan tersedia
    const existing = await db.query(
      "SELECT id FROM activities WHERE id = $1",
      [id]
    );

    if (existing.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Kegiatan tidak ditemukan.",
      });
    }

    // Perbarui kegiatan
    await db.query(
      `UPDATE activities
       SET
         title = $1,
         category = $2,
         description = $3,
         location = $4,
         start_date = $5,
         status = $6
       WHERE id = $7`,
      [
        title,
        category,
        description,
        location,
        `${date} 00:00:00`,
        dbStatus,
        id,
      ]
    );

    res.status(200).json({
      success: true,
      message: "Kegiatan berhasil diperbarui.",
    });
  } catch (error) {
    console.error("Gagal memperbarui kegiatan:", error);

    res.status(500).json({
      success: false,
      message: "Gagal memperbarui kegiatan.",
    });
  }
};

// Menghapus kegiatan
const deleteActivity = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await db.query(
      "DELETE FROM activities WHERE id = $1",
      [id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "Kegiatan tidak ditemukan.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Kegiatan berhasil dihapus.",
    });
  } catch (error) {
    console.error("Gagal menghapus kegiatan:", error);

    res.status(500).json({
      success: false,
      message: "Gagal menghapus kegiatan.",
    });
  }
};

module.exports = {
  getAllActivities,
  createActivity,
  updateActivity,
  deleteActivity,
};
