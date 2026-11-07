const express = require("express");
const router = express.Router();

const { loginAdmin } = require("../controllers/authController");
const verifyToken = require("../middleware/authMiddleware");

// Login admin
router.post("/login", loginAdmin);

// Memeriksa identitas admin yang sedang login
router.get("/me", verifyToken, (req, res) => {
  res.json({
    success: true,
    message: "Token valid.",
    admin: req.admin,
  });
});

module.exports = router;