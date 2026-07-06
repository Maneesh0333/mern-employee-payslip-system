const Payslip = require("../models/Payslip");
const Employee = require("../models/Employee");

const calculateSalary = require("../utils/salaryCalculator");

exports.generatePayslip = async (req, res, next) => {
  try {
    const { employeeId, month, leaveDays } = req.body;

    const employee = await Employee.findById(employeeId);

    if (!employee) {
      const error = new Error("Employee not found");
      error.status = 404;
      return next(error);
    }

    const salary = calculateSalary(employee, leaveDays);

    const payslip = await Payslip.create({
      employee: employee._id,
      month,
      leaveDays,
      ...salary,
    });

    res.status(201).json({
      success: true,
      message: "Payslip created",
      payslip,
    });
  } catch (error) {
    next(error);
  }
};

exports.getPayslips = async (req, res, next) => {
  try {
    const payslips = await Payslip.find().populate("employee");

    res.status(200).json({
      success: true,
      message: "Payslip Fetched",
      payslips,
    });
  } catch (error) {
    next(error);
  }
};
