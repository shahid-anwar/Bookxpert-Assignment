import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import Employees from "../../pages/Employees/Employees";
import "./Dashboard.css";

export default function Dashboard() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div>
      {/* Header */}
      <header className="dashboard-header">
        <div className="dashboard-header-container">
          <div className="dashboard-header-content">
            {/* Logo & Title */}
            <div className="dashboard-logo">
              <div className="dashboard-logo-icon">👥</div>
              <div>
                <div className="dashboard-title">Employee Dashboard</div>
                <div className="dashboard-subtitle">Management System</div>
              </div>
            </div>

            {/* User Section */}
            <div className="dashboard-user-section">
              <div className="dashboard-user-info">
                <div className="dashboard-user-name">Admin User</div>
                <div className="dashboard-user-role">Administrator</div>
              </div>

              <button className="dashboard-logout-btn" onClick={handleLogout}>
                🚪 Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ padding: "1rem 2rem" }}>
        <Employees />
      </main>
    </div>
  );
}
