import { createBrowserRouter, Navigate } from "react-router-dom";

import RootLayout from "./RootLayout";
import ProtectedRoute from "../auth/ProtectedRoute";
import MainLayout from "../components/layout/MainLayout";

import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import Income from "../pages/Income";
import Expenses from "../pages/Expenses";
import Report from "../pages/Report";
import NotFound from "../pages/NotFound";

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: "/", element: <Navigate to="/dashboard" replace /> },

      // Public
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },

      // Protected
      {
        element: <ProtectedRoute />,
        children: [
          {
            element: <MainLayout />,
            children: [
              { path: "/dashboard", element: <Dashboard /> },
              { path: "/income", element: <Income /> },
              { path: "/expenses", element: <Expenses /> },
              { path: "/report", element: <Report /> }
            ]
          }
        ]
      },

      // { path: "*", element: <NotFound /> }
    ]
  }
]);

