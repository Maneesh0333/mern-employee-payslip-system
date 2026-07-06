const calculateSalary = (employee, leaveDays) => {
  const hra = (employee.basicSalary * employee.hraPercent) / 100;

  const da = (employee.basicSalary * employee.daPercent) / 100;

  const allowance = (employee.basicSalary * employee.allowancePercent) / 100;

  const grossSalary = employee.basicSalary + hra + da + allowance;

  const perDaySalary = grossSalary / 30;

  const leaveDeduction = perDaySalary * leaveDays;

  const pf = (employee.basicSalary * employee.pfPercent) / 100;

  const esi = (employee.basicSalary * employee.esiPercent) / 100;

  const netSalary = grossSalary - leaveDeduction - pf - esi;

  return {
    grossSalary,
    leaveDeduction,
    pf,
    esi,
    netSalary,
  };
};

module.exports = calculateSalary;
