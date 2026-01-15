import { useState } from "react";
import { Card, Form, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "react-toastify";
import { ClipLoader } from "react-spinners";

import { loginSchema } from "../forms/authSchema";
import { loginApi } from "../api/authApi";
import { useAuth } from "../auth/useAuth";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(loginSchema),
    defaultValues: { email: "", password: "" }
  });

  async function onSubmit(values) {
    setLoading(true);
    try {
      const data = await loginApi(values); // { token }
      if (!data?.token) {
        toast.error("Login failed: token not returned.");
        return;
      }

      login(data.token);
      toast.success("Welcome back!");
      navigate("/dashboard", { replace: true });
    } catch (err) {
      // If backend sends a message, use it; otherwise generic
      const msg =
        err?.response?.data?.message ||
        "Login failed. Check your email and password.";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-vh-100 d-flex align-items-center bg-light">
      <div className="container" style={{ maxWidth: 420 }}>
        <div className="text-center mb-3">
          <h1 className="h3 mb-1">Income Expense Tracker</h1>
          <p className="text-muted mb-0">Login to your account</p>
        </div>

        <Card className="shadow-sm border-0">
          <Card.Body className="p-4">
            <Form onSubmit={handleSubmit(onSubmit)}>
              {/* Email */}
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="user@example.com"
                  isInvalid={!!errors.email}
                  {...register("email")}
                  disabled={loading}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.email?.message}
                </Form.Control.Feedback>
              </Form.Group>

              {/* Password */}
              <Form.Group className="mb-3">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  placeholder="Enter your password"
                  isInvalid={!!errors.password}
                  {...register("password")}
                  disabled={loading}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.password?.message}
                </Form.Control.Feedback>
              </Form.Group>

              {/* Submit */}
              <Button
                type="submit"
                className="w-100 d-flex align-items-center justify-content-center gap-2"
                disabled={loading}
              >
                {loading && <ClipLoader size={18} />}
                {loading ? "Logging in..." : "Login"}
              </Button>

              {/* Link to register */}
              <div className="text-center mt-3">
                <span className="text-muted">No account? </span>
                <Link to="/register">Register</Link>
              </div>
            </Form>
          </Card.Body>
        </Card>

      
      </div>
    </div>
  );
}
