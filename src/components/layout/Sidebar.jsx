import { NavLink } from "react-router-dom";
import { FiHome, FiTrendingUp, FiTrendingDown, FiBarChart2 } from "react-icons/fi";

const linkClass = ({ isActive }) =>
  `nav-link d-flex align-items-center gap-2 ${
    isActive ? "active fw-bold" : "text-dark"
  }`;

export default function Sidebar() {
  return (
    <div className="border-end bg-white h-100 p-2">
      <div className="text-uppercase small text-muted px-3 pt-2 pb-1">
        Menu
      </div>

      <nav className="nav flex-column">
        <NavLink to="/dashboard" className={linkClass}>
          <FiHome /> Dashboard
        </NavLink>

        <NavLink to="/income" className={linkClass}>
          <FiTrendingUp /> Income
        </NavLink>

        <NavLink to="/expenses" className={linkClass}>
          <FiTrendingDown /> Expenses
        </NavLink>

        <NavLink to="/report" className={linkClass}>
          <FiBarChart2 /> Report
        </NavLink>
      </nav>
    </div>
  );
}
