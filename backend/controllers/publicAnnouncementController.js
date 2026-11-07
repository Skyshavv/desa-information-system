const db = require("../config/database");

// Mengambil semua pengumuman yang dipublikasikan
const getPublishedAnnouncements = async (req, res) => {
  try {
    const result = await db.query(
      `SELECT
        id,
        title,
        category,
        description,
        priority,
        announcement_date,
        published_at
      FROM announcements
      WHERE status = 'published'
      ORDER BY announcement_date DESC, published_at DESC`
    );

    res.status(200).json({
      success: true,
      data: result.rows,
    });
  } catch (error) {
    console.error("Gagal mengambil pengumuman publik:", error);

    res.status(500).json({
      success: false,
      message: "Gagal mengambil data pengumuman.",
    });
  }
};

// Mengambil detail pengumuman berdasarkan ID
const getPublishedAnnouncementById = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await db.query(
      `SELECT
        id,
        title,
        category,
        description,
        priority,
        announcement_date,
        published_at
      FROM announcements
      WHERE id = $1 AND status = 'published'
      LIMIT 1`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Pengumuman tidak ditemukan.",
      });
    }

    res.status(200).json({
      success: true,
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Gagal mengambil detail pengumuman:", error);

    res.status(500).json({
      success: false,
      message: "Gagal mengambil detail pengumuman.",
    });
  }
};

module.exports = {
  getPublishedAnnouncements,
  getPublishedAnnouncementById,
};