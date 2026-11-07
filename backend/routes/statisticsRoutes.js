
const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

const {
  getDashboardStatistics,
} = require("../controllers/statisticsController");

router.use(verifyToken);

router.get("/", getDashboardStatistics);

module.exports = router;
