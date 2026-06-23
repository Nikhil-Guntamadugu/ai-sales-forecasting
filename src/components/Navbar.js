import { Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem("user");
    setIsLoggedIn(!!user);
  }, [location]);   // 🔥 this is the fix

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <nav style={{ padding: "20px 50px", display: "flex", justifyContent: "space-between" }}>
      <h2>🚀 AI Sales</h2>

      {isLoggedIn ? (
        <div style={{ display: "flex", gap: "20px" }}>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/models">Models</Link>
          <Link to="/insights">Insights</Link>
          <Link to="/simulations">Simulations</Link>
          <Link to="/upload">Upload</Link>
          <Link to="/ai">AI</Link>
          <button onClick={logout}>Logout</button>
        </div>
      ) : (
        <div style={{ display: "flex", gap: "20px" }}>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;