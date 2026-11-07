
const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

const {
  getAllActivities,
  createActivity,
  updateActivity,
  deleteActivity,
} = require("../controllers/activityController");

// Semua endpoint wajib menggunakan token admin
router.use(verifyToken);

// Mengambil seluruh kegiatan
router.get("/", getAllActivities);

// Menambahkan kegiatan
router.post("/", createActivity);

// Memperbarui kegiatan berdasarkan ID
router.put("/:id", updateActivity);

// Menghapus kegiatan berdasarkan ID
router.delete("/:id", deleteActivity);

module.exports = router;
