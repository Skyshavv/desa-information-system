
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./config/database");

const authRoutes = require("./routes/authRoutes");
const announcementRoutes = require("./routes/announcementRoutes");
const publicAnnouncementRoutes = require("./routes/publicAnnouncementRoutes");
const activityRoutes = require("./routes/activityRoutes");
const publicActivityRoutes = require("./routes/publicActivityRoutes");
const statisticsRoutes = require("./routes/statisticsRoutes");
const visitorRoutes = require("./routes/visitorRoutes");

const app = express();

// ================================
// MIDDLEWARE
// ================================

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ================================
// ROUTES
// ================================

// Authentication
app.use("/api/auth", authRoutes);

// Admin announcements
app.use("/api/admin/announcements", announcementRoutes);

// Public announcements
app.use("/api/announcements", publicAnnouncementRoutes);

// Admin activities
app.use("/api/admin/activities", activityRoutes);

// Public activities
app.use("/api/activities", publicActivityRoutes);

// Admin statistics
app.use("/api/admin/statistics", statisticsRoutes);

// Visitor tracking
app.use("/api/visitors", visitorRoutes);

// ================================
// TEST API
// ================================

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "API Sistem Informasi Desa Berhasil Berjalan!",
  });
});

// ================================
// TEST DATABASE (SUPABASE)
// ================================

app.get("/api/test-db", async (req, res) => {
  try {
    const result = await db.query(`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
      AND table_type = 'BASE TABLE'
      ORDER BY table_name
    `);

    res.json({
      success: true,
      message: "Koneksi database Supabase berhasil!",
      total_tables: result.rows.length,
      tables: result.rows.map((row) => row.table_name),
    });
  } catch (error) {
    console.error("Database error:", error);

    res.status(500).json({
      success: false,
      message: "Koneksi database gagal!",
      error: error.message,
    });
  }
});

// ================================
// GLOBAL ERROR HANDLER
// ================================

app.use((err, req, res, next) => {
  console.error("Server error:", err);

  res.status(500).json({
    success: false,
    message: "Terjadi kesalahan pada server.",
  });
});

// ================================
// SERVER
// ================================

// Menjalankan server secara lokal
if (require.main === module) {
  const PORT = process.env.PORT || 3001;

  app.listen(PORT, () => {
    console.log(`Server berjalan pada port ${PORT}`);
  });
}

// Export Express app untuk Netlify Functions
module.exports = app;