import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoute() {
  // Temporary simple check (we’ll replace with AuthContext later)
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

