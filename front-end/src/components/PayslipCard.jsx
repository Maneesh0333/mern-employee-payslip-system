import { toPng } from "html-to-image";
import jsPDF from "jspdf";

function PayslipCard({ payslip }) {
  const downloadPDF = async () => {
    const element = document.getElementById(`payslip-${payslip._id}`);

    const dataUrl = await toPng(element, {
      cacheBust: true,
      pixelRatio: 2,
    });

    const pdf = new jsPDF("p", "mm", "a4");

    const imgProps = pdf.getImageProperties(dataUrl);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

    pdf.addImage(dataUrl, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(`${payslip.employee.name}-Payslip.pdf`);
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
      {/* PDF Content */}

      <div id={`payslip-${payslip._id}`} className="p-8">
        {/* Header */}

        <div className="border-b pb-6 mb-6">
          <h1 className="text-3xl font-bold text-slate-800">
            Employee Payslip
          </h1>

          <p className="text-slate-500 mt-1">Salary Slip • {payslip.month}</p>
        </div>

        {/* Employee Details */}

        <div className="grid grid-cols-2 gap-4 mb-8">
          <div>
            <p className="text-sm text-slate-500">Employee Name</p>

            <p className="font-semibold text-slate-800">
              {payslip.employee.name}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Employee ID</p>

            <p className="font-semibold">{payslip.employee.employeeId}</p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Designation</p>

            <p className="font-semibold">{payslip.employee.designation}</p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Salary Month</p>

            <p className="font-semibold">{payslip.month}</p>
          </div>
        </div>

        {/* Salary Details */}

        <div className="border rounded-2xl overflow-hidden">
          <div className="bg-slate-100 px-5 py-3">
            <h2 className="font-bold text-slate-700">Salary Breakdown</h2>
          </div>

          <div className="divide-y">
            <div className="flex justify-between px-5 py-3">
              <span className="text-slate-600">Gross Salary</span>

              <span className="font-semibold">₹{payslip.grossSalary}</span>
            </div>

            <div className="flex justify-between px-5 py-3">
              <span className="text-slate-600">Leave Deduction</span>

              <span className="font-semibold text-red-600">
                - ₹{payslip.leaveDeduction}
              </span>
            </div>

            <div className="flex justify-between px-5 py-3">
              <span className="text-slate-600">PF</span>

              <span className="font-semibold text-red-600">
                - ₹{payslip.pf}
              </span>
            </div>

            <div className="flex justify-between px-5 py-3">
              <span className="text-slate-600">ESI</span>

              <span className="font-semibold text-red-600">
                - ₹{payslip.esi}
              </span>
            </div>

            <div className="flex justify-between px-5 py-4 bg-green-50">
              <span className="text-lg font-bold text-green-700">
                Net Salary
              </span>

              <span className="text-xl font-bold text-green-700">
                ₹{payslip.netSalary}
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}

        <div className="mt-8 text-center text-sm text-slate-400">
          This is a computer-generated payslip and does not require a signature.
        </div>
      </div>

      {/* Download Button */}
      <div className="px-6 pb-6 bg-slate-50">
        <button
          onClick={downloadPDF}
          className="w-full bg-blue-600 cursor-pointer hover:bg-blue-700 transition-all text-white py-3 rounded-xl font-semibold"
        >
          📄 Download PDF
        </button>
      </div>
    </div>
  );
}

export default PayslipCard;
