import { axiosClient } from "./axiosClient";

export async function getAllIncome() {
  const res = await axiosClient.get("/api/income");
  return res.data; // IncomeResponse[]
}

export async function createIncome(payload) {
  // payload: { amount, source, date }
  const res = await axiosClient.post("/api/income", payload);
  return res.data; // IncomeResponse
}
