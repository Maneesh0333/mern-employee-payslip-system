const Employee = require("../models/Employee");
const Payslip = require("../models/Payslip");
const { countDocuments } = require("../models/User");

exports.getDashboardStats = async (req, res, next) => {
  try {
    const employeeCount = await Employee.countDocuments();
    const payslipCount = await Payslip.countDocuments();

    return res.status(201).json({
      success: true,
      message: "Dashboard stats fetched",
      data: { employeeCount, payslipCount },
    });
  } catch (error) {
    next(error);
  }
};
