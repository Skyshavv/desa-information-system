
const express = require("express");
const router = express.Router();

const {
  recordVisitor,
} = require("../controllers/visitorController");

router.post("/", recordVisitor);

module.exports = router;
