import { Container, Navbar, Nav, Dropdown } from "react-bootstrap";
import { FiBell, FiUser } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/useAuth";
import { toast } from "react-toastify";

export default function TopNav() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  function handleLogout() {
    logout();
    toast.info("Logged out");
    navigate("/login", { replace: true });
  }

  return (
    <Navbar bg="white" expand="lg" className="border-bottom shadow-sm">
      <Container fluid className="px-3">
        <Navbar.Brand className="fw-semibold">
          Income Expense Tracker
        </Navbar.Brand>

        <Nav className="ms-auto align-items-center gap-3">
          {/* Notifications icon */}
          <Nav.Link className="p-1">
            <FiBell size={20} />
          </Nav.Link>

          {/* User dropdown */}
          <Dropdown align="end">
            <Dropdown.Toggle variant="light" className="d-flex align-items-center gap-2">
              <FiUser size={18} />
              <span className="d-none d-md-inline">Account</span>
            </Dropdown.Toggle>

            <Dropdown.Menu>
              <Dropdown.Item onClick={() => navigate("/report")}>
                View Report
              </Dropdown.Item>
              <Dropdown.Divider />
              <Dropdown.Item onClick={handleLogout}>Logout</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </Nav>
      </Container>
    </Navbar>
  );
}
