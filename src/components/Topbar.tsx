import "./Topbar.css";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { memo } from "react";

const Topbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="topbar">
      <h1>TIMOTHY Dashboard</h1>
      <div className="topbar-right">
        <button
          className="topbar-logout"
          type="button"
          onClick={handleLogout}
          aria-label="Log out"
        >
          Logout
        </button>
        <div className="topbar-user">
          <div className="topbar-avatar">
            <img
              src="https://i.pravatar.cc/100?img=1"
              alt={user?.name ? `${user.name} avatar` : "User avatar"}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="topbar-user-info">
            <span className="topbar-name">{user?.name ?? "Timothy "}</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default memo(Topbar);
