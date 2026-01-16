import { useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/useAuth";

export default function AppShell({ children }) {
  const navigate = useNavigate();
  const { logout } = useAuth();

  useEffect(() => {
    function onExpired() {
      logout();
      toast.error("Session expired. Please login again.");
      navigate("/login", { replace: true });
    }

    window.addEventListener("auth:expired", onExpired);
    return () => window.removeEventListener("auth:expired", onExpired);
  }, [logout, navigate]);

  return (
    <>
      {children}
      <ToastContainer position="top-right" autoClose={2500} />
    </>
  );
}
 //AppShell handles global concerns (session expiration, toasts)