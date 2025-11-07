import "./Sidebar.css";
import { NavLink } from "react-router-dom";
import { memo } from "react";

const menuItems = [
  { label: "Dashboard", icon: "fas fa-gauge", to: "/admin/dashboard" },
  { label: "Users", icon: "fas fa-user" },
  { label: "Assets", icon: "fas fa-box" },
  { label: "Maint.", icon: "fas fa-screwdriver-wrench" },
  { label: "Work", icon: "fas fa-briefcase" },
  { label: "Tasks", icon: "fas fa-list-check" },
  { label: "Audit Log", icon: "fas fa-file-alt" },
];

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-square">TIMOTHY</div>
      </div>

      <nav className="sidebar-menu" aria-label="Primary">
        {menuItems.map((item) =>
          item.to ? (
            <NavLink
              key={item.label}
              to={item.to}
              className={({ isActive }) =>
                "sidebar-item" + (isActive ? " sidebar-item--active" : "")
              }
            >
              <i className={item.icon} aria-hidden="true" />
              <span>{item.label}</span>
            </NavLink>
          ) : (
            <div key={item.label} className="sidebar-item" aria-disabled="true">
              <i className={item.icon} aria-hidden="true" />
              <span>{item.label}</span>
            </div>
          )
        )}
      </nav>
    </aside>
  );
};

export default memo(Sidebar);
