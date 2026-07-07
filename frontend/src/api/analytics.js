import api from "./axios";

export const getTeacherAnalytics = async () => {
  const response = await api.get("/analytics/teacher");
  return response.data;
};

export const getStudentAnalytics = async () => {
  const response = await api.get("/analytics/student");
  return response.data;
};