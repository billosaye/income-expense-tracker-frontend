import { useState } from "react";
import { Card, Form, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "react-toastify";
import { ClipLoader } from "react-spinners";

import { registerSchema } from "../forms/authSchema";
import { registerApi } from "../api/authApi";
import { useAuth } from "../auth/useAuth";

export default function Register() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(registerSchema),
    defaultValues: { email: "", password: "", confirmPassword: "" }
  });

  async function onSubmit(values) {
    setLoading(true);
    try {
      // Send only what backend expects
      const payload = { email: values.email, password: values.password };

      const data = await registerApi(payload); // { token }
      if (!data?.token) {
        toast.error("Registration failed: token not returned.");
        return;
      }

      // Auto-login after registration
      login(data.token);
      toast.success("Account created!");
      navigate("/dashboard", { replace: true });
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        "Registration failed. Try a different email.";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-vh-100 d-flex align-items-center bg-light">
      <div className="container" style={{ maxWidth: 420 }}>
        <div className="text-center mb-3">
          <h1 className="h3 mb-1">Create account</h1>
          <p className="text-muted mb-0">Register to start tracking</p>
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
                  placeholder="Create a password"
                  isInvalid={!!errors.password}
                  {...register("password")}
                  disabled={loading}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.password?.message}
                </Form.Control.Feedback>
              </Form.Group>

              {/* Confirm Password */}
              <Form.Group className="mb-3">
                <Form.Label>Confirm Password</Form.Label>
                <Form.Control
                  type="password"
                  placeholder="Repeat your password"
                  isInvalid={!!errors.confirmPassword}
                  {...register("confirmPassword")}
                  disabled={loading}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.confirmPassword?.message}
                </Form.Control.Feedback>
              </Form.Group>

              {/* Submit */}
              <Button
                type="submit"
                className="w-100 d-flex align-items-center justify-content-center gap-2"
                disabled={loading}
              >
                {loading && <ClipLoader size={18} />}
                {loading ? "Creating..." : "Create account"}
              </Button>

              {/* Link to login */}
              <div className="text-center mt-3">
                <span className="text-muted">Already have an account? </span>
                <Link to="/login">Login</Link>
              </div>
            </Form>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
}
