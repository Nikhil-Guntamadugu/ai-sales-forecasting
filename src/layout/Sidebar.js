import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FaTachometerAlt,
  FaBrain,
  FaChartLine,
  FaPlay,
  FaUpload,
  FaRobot,
  FaUserCircle,
  FaSignOutAlt,
  FaBars
} from "react-icons/fa";

function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  const storedUser = localStorage.getItem("user");
  let user = null;

  try {
    user = JSON.parse(storedUser);
  } catch {
    user = storedUser ? { username: storedUser } : null;
  }

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const menuItems = [
    { path: "/dashboard", label: "Dashboard", icon: <FaTachometerAlt /> },
    { path: "/models", label: "Models", icon: <FaBrain /> },
    { path: "/insights", label: "Insights", icon: <FaChartLine /> },
    { path: "/simulations", label: "Simulations", icon: <FaPlay /> },
    { path: "/upload", label: "Upload", icon: <FaUpload /> },
    { path: "/ai", label: "AI Lab", icon: <FaRobot /> },
  ];

  return (
    <div className={`premium-sidebar ${collapsed ? "collapsed" : ""}`}>

      {/* Toggle Button */}
      <div className="sidebar-toggle" onClick={() => setCollapsed(!collapsed)}>
        <FaBars />
      </div>

      {/* Menu */}
      <div className="sidebar-menu">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`sidebar-link ${
              location.pathname === item.path ? "active" : ""
            }`}
          >
            <span className="icon">{item.icon}</span>
            {!collapsed && <span className="label">{item.label}</span>}
          </Link>
        ))}
      </div>

      {/* Bottom Profile */}
      {user && (
        <div className="sidebar-profile">
          <div className="profile-section">
            <FaUserCircle className="profile-icon" />
            {!collapsed && (
              <div>
                <div className="profile-name">{user.username}</div>
                <div className="profile-role">{user.role || "User"}</div>
              </div>
            )}
          </div>

          <button className="logout-btn" onClick={logout}>
            <FaSignOutAlt />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      )}
    </div>
  );
}

export default Sidebar;