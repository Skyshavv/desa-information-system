
const db = require("../config/database");

const recordVisitor = async (req, res) => {
  try {
    const { visitorId } = req.body;

    if (
      !visitorId ||
      typeof visitorId !== "string" ||
      visitorId.length > 36
    ) {
      return res.status(400).json({
        success: false,
        message: "ID pengunjung tidak valid.",
      });
    }

    await db.query(
      `INSERT INTO visitor_logs (visitor_id)
       VALUES ($1)
       ON CONFLICT (visitor_id) DO NOTHING`,
      [visitorId]
    );

    res.status(200).json({
      success: true,
      message: "Data pengunjung berhasil diproses.",
    });
  } catch (error) {
    console.error("Gagal mencatat pengunjung:", error);

    res.status(500).json({
      success: false,
      message: "Gagal mencatat data pengunjung.",
    });
  }
};

module.exports = { recordVisitor };
