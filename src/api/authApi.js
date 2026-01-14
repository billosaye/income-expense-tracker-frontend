import { axiosClient } from "./axiosClient";

export async function loginApi(data) {
  const res = await axiosClient.post("/api/auth/login", data);
  return res.data; // { token }
}

export async function registerApi(data) {
  const res = await axiosClient.post("/api/auth/register", data);
  return res.data; // { token }
}
