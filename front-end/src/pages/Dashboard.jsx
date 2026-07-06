import { Link } from "react-router-dom";
import Header from "../components/Header";
import StatsCard from "../components/StatsCard";
import NavigationCard from "../components/NavigationCard";
import { dashboardStat } from "../services/dashboardService";
import { useQuery } from "@tanstack/react-query";

function Dashboard() {
  const { data: stat = [] } = useQuery({
    queryKey: ["dashboard-stat"],
    queryFn: dashboardStat,
    placeholderData: (prev) => prev,
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 p-6">
      <div className="max-w-7xl mx-auto">
        <Header
          title={"Employee Payslip System"}
          description={
            "Manage employees, generate payslips, and track salary recordseasily."
          }
        />

        {/* Stats Section */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <StatsCard
            title={"Total Employees"}
            description={stat?.data?.employeeCount || 0}
          />
          <StatsCard
            title={" Payslips Generated"}
            description={stat?.data?.payslipCount || 0}
          />
          <StatsCard title={" Monthly Payroll"} description={"₹12.5L"} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <NavigationCard
            to="/employees"
            icon="👨‍💼"
            iconBg="bg-blue-100"
            iconColor="text-blue-600"
            accentColor="text-blue-500"
            title="Employees"
            description="Add, edit, and manage employee records including salary structure, allowances, deductions, and designation details."
          />

          <NavigationCard
            to="/payslips"
            icon="📄"
            iconBg="bg-green-100"
            iconColor="text-green-600"
            accentColor="text-green-500"
            title="Payslips"
            description="Generate employee payslips automatically with leave deductions, salary calculations, and downloadable PDF support."
          />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
