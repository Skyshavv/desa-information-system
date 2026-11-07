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

// Middleware
app.use(cors());
app.use(express.json());

app.use(express.urlencoded({ extended: true }));
app.use("/api/admin/announcements", announcementRoutes);
app.use("/api/announcements", publicAnnouncementRoutes);
app.use("/api/admin/activities", activityRoutes);
app.use("/api/activities", publicActivityRoutes);
app.use("/api/admin/statistics", statisticsRoutes);
app.use("/api/visitors", visitorRoutes);

// Routes
app.use("/api/auth", authRoutes);

// Test API
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "API Sistem Informasi Desa Berhasil Berjalan!",
  });
});

app.get("/api/test-db", async (req, res) => {
  try {
    const [tables] = await db.query("SHOW TABLES");

    res.json({
      success: true,
      message: "Koneksi database berhasil!",
      database: process.env.DB_NAME,
      total_tables: tables.length,
      tables,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Koneksi database gagal!",
      error: error.message,
    });
  }
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Backend berjalan di http://localhost:${PORT}`);
});