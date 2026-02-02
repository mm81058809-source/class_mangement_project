// src/components/
import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  // Read session — if not logged, hide navbar completely
  const user = (() => {
    try {
      const raw = localStorage.getItem("app_session_v1");
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  })();

  if (!user) return null;  // 🔥 This removes navbar on login page

  const handleLogout = () => {
    localStorage.removeItem("app_session_v1");
    navigate("/");
  };

  return (
    <nav className="w-full bg-[#0c1022] text-white py-4 px-8 flex items-center justify-between shadow">
      <div className="flex items-center gap-4">
        <span className="font-bold text-xl">CMS</span>

        <Link to="/" className={`px-3 py-2 rounded ${location.pathname === "/" ? "bg-[#1c2136]" : ""}`}>
          Home
        </Link>

        <Link to="/students" className={`px-3 py-2 rounded ${location.pathname === "/students" ? "bg-[#1c2136]" : ""}`}>
          Students
        </Link>

        <Link to="/attendance" className={`px-3 py-2 rounded ${location.pathname === "/attendance" ? "bg-[#1c2136]" : ""}`}>
          Attendance
        </Link>

        <Link to="/marks" className={`px-3 py-2 rounded ${location.pathname === "/marks" ? "bg-[#1c2136]" : ""}`}>
          Marks
        </Link>

        <Link to="/reports" className={`px-3 py-2 rounded ${location.pathname === "/reports" ? "bg-[#1c2136]" : ""}`}>
          Reports
        </Link>
      </div>

      <button
        onClick={handleLogout}
        className="bg-red-600 px-4 py-2 rounded-lg font-semibold hover:bg-red-700"
      >
        Log Out
      </button>
    </nav>
  );
}
