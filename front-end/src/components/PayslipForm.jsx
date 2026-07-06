const PayslipForm = ({
  formData,
  setFormData,
  employees,
  handleSubmit,
  isPending,
}) => {
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-slate-200">
      <h2 className="text-2xl font-semibold text-slate-700 mb-6">
        Generate New Payslip
      </h2>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        {/* Employee */}

        <div>
          <label className="block text-sm font-medium text-slate-600 mb-2">
            Employee
          </label>

          <select
            name="employeeId"
            value={formData.employeeId}
            onChange={handleChange}
            className="w-full border border-slate-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="">Select Employee</option>

            {employees?.map((employee) => (
              <option key={employee._id} value={employee._id}>
                {employee.name}
              </option>
            ))}
          </select>
        </div>

        {/* Month */}

        <div>
          <label className="block text-sm font-medium text-slate-600 mb-2">
            Salary Month
          </label>

          <input
            type="month"
            name="month"
            value={formData.month}
            onChange={handleChange}
            className="w-full border border-slate-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        {/* Leave Days */}

        <div>
          <label className="block text-sm font-medium text-slate-600 mb-2">
            Leave Days
          </label>

          <input
            type="number"
            name="leaveDays"
            value={formData.leaveDays}
            placeholder="Enter leave days"
            onChange={handleChange}
            className="w-full border border-slate-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <div className="md:col-span-3">
          <button
            disabled={isPending}
            className="w-full md:w-auto cursor-pointer bg-green-600 hover:bg-green-700 transition text-white px-8 py-3 rounded-xl font-medium disabled:opacity-50"
          >
            {isPending ? "Generating..." : "Generate Payslip"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default PayslipForm;
