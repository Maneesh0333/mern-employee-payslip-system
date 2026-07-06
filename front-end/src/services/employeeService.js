import API from "../api/axios";

export const getEmployees = async () => {
  const response = await API.get("/employees");
  return response.data;
};

export const createEmployee = async (data) => {
  const response = await API.post("/employees", data);
  return response.data;
};
