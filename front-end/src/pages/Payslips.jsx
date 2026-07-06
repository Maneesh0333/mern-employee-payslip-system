import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import Header from "../components/Header";
import PayslipCard from "../components/PayslipCard";
import PayslipForm from "../components/PayslipForm";

import { getEmployees } from "../services/employeeService";
import { generatePayslip, getPayslips } from "../services/payslipService";

const initialState = {
  employeeId: "",
  month: "",
  leaveDays: 0,
};

function Payslips() {
  const queryClient = useQueryClient();

  const [formData, setFormData] = useState(initialState);

  const { data: employees = [] } = useQuery({
    queryKey: ["employees"],
    queryFn: getEmployees,
  });

  const { data: payslips = [], isLoading } = useQuery({
    queryKey: ["payslips"],
    queryFn: getPayslips,
  });

  const mutation = useMutation({
    mutationFn: generatePayslip,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["payslips"],
      });

      toast.success("Payslip generated successfully");

      setFormData(initialState);
    },

    onError: (error) => {
      toast.error(error.response?.data?.message || "Payslip generation failed");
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
          title="Payslip Generator"
          description="Generate and manage employee payslips"
          TitleClassName="text-4xl!"
          DescriptionClassName="text-base!"
        />

        <PayslipForm
          formData={formData}
          setFormData={setFormData}
          employees={employees}
          handleSubmit={handleSubmit}
          isPending={mutation.isPending}
        />

        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-slate-700">
              Generated Payslips
            </h2>

            <span className="bg-green-100 text-green-700 px-4 py-1 rounded-full text-sm font-medium">
              {payslips?.payslips?.length} Payslips
            </span>
          </div>

          {isLoading ? (
            <div className="bg-white rounded-2xl shadow p-10 text-center text-slate-500">
              Loading payslips...
            </div>
          ) : payslips?.payslips?.length === 0 ? (
            <div className="bg-white rounded-2xl shadow p-10 text-center text-slate-500">
              No payslips generated yet
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {payslips?.payslips?.map((payslip) => (
                <PayslipCard key={payslip._id} payslip={payslip} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Payslips;
