const express = require("express");
const router = express.Router();

const {
  getPublishedAnnouncements,
  getPublishedAnnouncementById,
} = require("../controllers/publicAnnouncementController");

// Mengambil semua pengumuman publik
router.get("/", getPublishedAnnouncements);

// Mengambil detail pengumuman berdasarkan ID
router.get("/:id", getPublishedAnnouncementById);

module.exports = router;