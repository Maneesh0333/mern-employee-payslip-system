import API from "../api/axios";

export const generatePayslip = async (data) => {
  const response = await API.post("/payslips/generate", data);
  return response.data;
};

export const getPayslips = async () => {
  const response = await API.get("/payslips");
  return response.data;
};
