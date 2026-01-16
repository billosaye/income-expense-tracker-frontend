import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import AuthProvider from "./auth/AuthContext";
import "bootstrap/dist/css/bootstrap.min.css";
import "react-toastify/dist/ReactToastify.css";
import { router } from "./app/routes";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider> {/*avails authentication state (login status and token) globally to all routes and components. */}
      <RouterProvider router={router} />
    </AuthProvider>
  </React.StrictMode>
);


//Complete Flow Diagram

{/*1. main.jsx starts
   ↓
2. AuthProvider initializes
   → Checks localStorage for token
   → Validates token expiration
   → Sets authentication state
   ↓
3. RouterProvider loads routes
   ↓
4. RootLayout wraps everything
   → AppShell sets up session listeners
   → <Outlet /> renders matched route
   ↓
5. Route matching:
   ├─ Public routes (/login, /register)
   │   → Render directly
   │
   └─ Protected routes (/dashboard, /income, etc.)
       → ProtectedRoute checks isAuthenticated
       → If false: redirect to /login
       → If true: MainLayout → render page
*/}
  