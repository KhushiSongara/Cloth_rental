const express = require("express");
const { dashboardData } = require("../controllers/dashboardController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, dashboardData);

module.exports = router;
