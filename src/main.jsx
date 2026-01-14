import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";


import AuthProvider from "./auth/AuthContext";

import "bootstrap/dist/css/bootstrap.min.css";
import "react-toastify/dist/ReactToastify.css";
import { router } from "./app/Routes";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </React.StrictMode>
);
