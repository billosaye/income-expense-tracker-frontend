import { Outlet } from "react-router-dom";
import TopNav from "./TopNav";
import Sidebar from "./Sidebar";

export default function MainLayout() {
  return (
    <div className="min-vh-100 bg-light">
      <TopNav />

      <div className="d-flex" style={{ minHeight: "calc(100vh - 56px)" }}>
        {/* Sidebar (hidden on small screens) */}
        <div className="d-none d-lg-block" style={{ width: 260 }}>
          <Sidebar />
        </div>

        {/* Content area */}
        <main className="flex-grow-1 p-3 p-md-4">
          <div className="container-fluid">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
