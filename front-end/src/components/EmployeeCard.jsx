const EmployeeCard = ({ employee }) => {
  return (
    <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-6 hover:shadow-2xl transition">
      <div className="flex items-center justify-between mb-4">
        <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center text-2xl">
          👤
        </div>

        <span className="text-sm bg-slate-100 px-3 py-1 rounded-full text-slate-600">
          {employee.employeeId}
        </span>
      </div>

      <h3 className="text-2xl font-bold text-slate-800">{employee.name}</h3>

      <p className="text-slate-500 mt-1">{employee.designation}</p>

      <div className="mt-5 space-y-2">
        <div className="flex justify-between">
          <span>Basic Salary</span>
          <span className="font-semibold">₹{employee.basicSalary}</span>
        </div>

        <div className="flex justify-between">
          <span>HRA</span>
          <span className="font-semibold">{employee.hraPercent}%</span>
        </div>

        <div className="flex justify-between">
          <span>PF</span>
          <span className="font-semibold">{employee.pfPercent}%</span>
        </div>
      </div>
    </div>
  );
};

export default EmployeeCard;
