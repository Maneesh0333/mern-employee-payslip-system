import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import Header from "../components/Header";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeCard from "../components/EmployeeCard";

import { getEmployees, createEmployee } from "../services/employeeService";

const initialState = {
  employeeId: "",
  name: "",
  designation: "",
  joiningDate: "",
  basicSalary: "",
  hraPercent: "",
  daPercent: "",
  allowancePercent: "",
  pfPercent: "",
  esiPercent: "",
};

function Employees() {
  const queryClient = useQueryClient();

  const [formData, setFormData] = useState(initialState);

  const { data: employees = [], isLoading } = useQuery({
    queryKey: ["employees"],
    queryFn: getEmployees,
  });

  const mutation = useMutation({
    mutationFn: createEmployee,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["employees"],
      });

      toast.success("Employee added successfully");

      setFormData(initialState);
    },

    onError: (error) => {
      toast.error(error.response?.data?.message || "Failed to add employee");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    mutation.mutate(formData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 p-6">
      <div className="max-w-7xl mx-auto">
        <Header
          title="Employee Management"
          description="Add and manage employee salary details"
          TitleClassName="text-4xl!"
          DescriptionClassName="text-base!"
        />

        <EmployeeForm
          formData={formData}
          setFormData={setFormData}
          handleSubmit={handleSubmit}
          isPending={mutation.isPending}
        />

        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-slate-800">
              Employee Records
            </h2>

            <span className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-medium">
              {employees.length} Employees
            </span>
          </div>

          {isLoading ? (
            <div className="bg-white rounded-2xl shadow p-10 text-center text-slate-500">
              Loading employees...
            </div>
          ) : employees.length === 0 ? (
            <div className="bg-white rounded-2xl shadow p-10 text-center text-slate-500">
              No employees added yet
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {employees.map((employee) => (
                <EmployeeCard key={employee._id} employee={employee} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Employees;
