import { axiosClient } from "./axiosClient";

export async function getReport() {
  const res = await axiosClient.get("/api/report");
  return res.data; // ReportResponse
}
