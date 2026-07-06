const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema(
  {
    employeeId: {
      type: String,
      required: true,
      unique: true,
    },

    name: {
      type: String,
      required: true,
    },

    designation: {
      type: String,
      required: true,
    },

    joiningDate: {
      type: Date,
      required: true,
    },

    basicSalary: {
      type: Number,
      required: true,
    },

    hraPercent: Number,

    daPercent: Number,

    allowancePercent: Number,

    pfPercent: Number,

    esiPercent: Number,
  },
  { timestamps: true },
);

module.exports = mongoose.model("Employee", employeeSchema);
