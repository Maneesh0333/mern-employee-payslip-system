const mongoose = require("mongoose");

const payslipSchema = new mongoose.Schema(
  {
    employee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
      required: true,
    },

    month: String,

    leaveDays: Number,

    grossSalary: Number,

    leaveDeduction: Number,

    pf: Number,

    esi: Number,

    netSalary: Number,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Payslip", payslipSchema);