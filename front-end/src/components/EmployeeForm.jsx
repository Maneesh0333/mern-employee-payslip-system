const EmployeeForm = ({ formData, setFormData, handleSubmit, isPending }) => {
  const fields = [
    {
      label: "Employee ID",
      name: "employeeId",
      type: "text",
      placeholder: "EMP1001",
    },
    {
      label: "Employee Name",
      name: "name",
      type: "text",
      placeholder: "Alex Mercer",
    },
    {
      label: "Designation",
      name: "designation",
      type: "text",
      placeholder: "Software Engineer",
    },
    {
      label: "Joining Date",
      name: "joiningDate",
      type: "date",
    },
    {
      label: "Basic Salary",
      name: "basicSalary",
      type: "number",
      placeholder: "50000",
    },
    {
      label: "HRA %",
      name: "hraPercent",
      type: "number",
      placeholder: "12",
    },
    {
      label: "DA %",
      name: "daPercent",
      type: "number",
      placeholder: "5",
    },
    {
      label: "Allowance %",
      name: "allowancePercent",
      type: "number",
      placeholder: "8",
    },
    {
      label: "PF %",
      name: "pfPercent",
      type: "number",
      placeholder: "12",
    },
    {
      label: "ESI %",
      name: "esiPercent",
      type: "number",
      placeholder: "0.75",
    },
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-8 mb-10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            Add New Employee
          </h2>

          <p className="text-slate-500 mt-1">
            Enter employee details and salary structure
          </p>
        </div>

        <div className="text-5xl">👨‍💼</div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        {fields.map((field) => (
          <div key={field.name}>
            <label className="block text-sm font-medium text-slate-600 mb-2">
              {field.label}
            </label>

            <input
              type={field.type}
              name={field.name}
              value={formData[field.name]}
              placeholder={field.placeholder}
              onChange={handleChange}
              className="w-full border border-slate-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        ))}

        <div className="lg:col-span-3 pt-2">
          <button
            disabled={isPending}
            className="bg-blue-600 hover:bg-blue-700 transition text-white px-8 py-3 rounded-xl font-medium disabled:opacity-50"
          >
            {isPending ? "Adding Employee..." : "Add Employee"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EmployeeForm;
