import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const handleSignOut = () => {
    navigate("/");
  };

  return (
    <nav className="navbar">
      <h2 className="logo">Task Manager</h2>

      <div className="nav-actions">
        <button className="signout-button" onClick={handleSignOut}>
          Sign Out
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
