import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ProfileDropdown() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  // ✅ Safe JSON parsing (prevents crash)
  const storedUser = localStorage.getItem("user");

  let user = null;

  try {
    user = JSON.parse(storedUser);
  } catch {
    // fallback if old string value exists
    user = storedUser ? { username: storedUser } : null;
  }

  // ✅ If no user, don't show profile
  if (!user) return null;

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="profile-container">
      <div
        className="profile-avatar"
        onClick={() => setOpen(!open)}
      >
        {user.username?.charAt(0).toUpperCase()}
      </div>

      {open && (
        <div className="profile-dropdown">
          <h4>{user.username}</h4>
          <p><strong>Email:</strong> {user.email || "Not Provided"}</p>
          <p><strong>Role:</strong> {user.role || "User"}</p>
          <p><strong>Login Time:</strong> {user.loginTime || "N/A"}</p>

          <button onClick={logout} className="logout-btn">
            Logout
          </button>
        </div>
      )}
    </div>
  );
}

export default ProfileDropdown;