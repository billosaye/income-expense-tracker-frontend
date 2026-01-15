import { axiosClient } from "./axiosClient";

export async function getAllExpenses() {
  const res = await axiosClient.get("/api/expense");
  return res.data; // ExpenseResponse[]
}

export async function createExpense(payload) {
  // payload: { amount, category, date }
  const res = await axiosClient.post("/api/expense", payload);
  return res.data; // ExpenseResponse
}
