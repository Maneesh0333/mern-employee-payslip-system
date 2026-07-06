const express = require("express");

const router = express.Router();
const protect = require("../middleware/authMiddleware");

const {
  generatePayslip,
  getPayslips,
} = require("../controllers/payslipController");

router.post("/generate", protect, generatePayslip);
router.get("/", protect, getPayslips);

module.exports = router;
