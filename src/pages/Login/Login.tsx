import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import "./Login.css";
export default function Login() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/");
    }
  }, [isAuthenticated, navigate]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login();
    navigate("/");
  };

  return (
    <div className="login-container">
      <form className="login-card login-form" onSubmit={handleLogin}>
        {/* Header */}
        <div className="login-header">
          <div className="login-icon">🔐</div>
          <h2 className="login-title">Welcome Back</h2>
          <p className="login-subtitle">Please login to continue</p>
        </div>

        {/* Username */}
        <div className="login-field">
          <label className="login-label">Username</label>
          <div className="login-input-wrapper">
            <span className="login-input-icon">👤</span>
            <input
              className="login-input"
              placeholder="Enter username"
              required
            />
          </div>
        </div>

        {/* Password */}
        <div className="login-field">
          <label className="login-label">Password</label>
          <div className="login-input-wrapper">
            <span className="login-input-icon">🔒</span>
            <input
              type="password"
              className="login-input"
              placeholder="Enter password"
              required
            />
          </div>
        </div>

        {/* Button */}
        <button type="submit" className="login-button">
          Login
        </button>

        {/* Footer */}
        <div className="login-footer">
          <p className="login-demo-text">
            Demo credentials can be used for testing
          </p>
        </div>
      </form>
    </div>
  );
}
