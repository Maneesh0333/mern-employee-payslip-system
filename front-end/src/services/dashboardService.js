import API from "../api/axios";

export const dashboardStat = async (data) => {
  const response = await API.get("/dashboard/stats", data);
  return response.data;
};
