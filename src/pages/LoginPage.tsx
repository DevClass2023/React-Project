import "./LoginPage.css";
import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();


    login("demo-token", {
      id: "1",
      name: "Timothy Admin",
      email,
    });

    navigate("/admin/dashboard");
  };

  return (
    <div className="login-page">
      <div className="login-left">
        <div className="login-logo-row">
          <div className="logo-square">A</div>
          <div>
            <div className="login-product-title">Bank IT Inventory</div>
            <div className="login-product-sub">Management System</div>
          </div>
        </div>
      </div>

      <div className="login-right">
        <div className="login-card">
          <div className="login-card-header">
            <div className="login-card-logo">
              <div className="logo-square small">TIMOTHY</div>
            </div>
            <h2>Sign In</h2>
            <p>Enter your login Details</p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            <label className="login-label">
              User Email
              <input
                type="email"
                placeholder="Enter your email here"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>

            <button type="submit" className="btn-primary">
              Login
            </button>

            <div className="login-divider">
              <span>Or</span>
            </div>

            <button type="button" className="btn-outline">
              Login with SSO Portal
            </button>

            <div className="login-footer">&copy; 2025 Coding Inc. Timothy Consultant</div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
