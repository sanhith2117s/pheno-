import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) setUser(storedUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-slate-800/80 border-b border-white/10 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo Section */}
        <Link to="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center shadow-lg">
            <span className="text-white font-bold text-xl">P</span>
          </div>
          <h1 className="text-white text-xl md:text-2xl font-bold tracking-wide">
            PHENOPREDICT
          </h1>
        </Link>

        {/* Navigation Links */}
        <div className="flex gap-3 items-center">
          {user ? (
            <>
              <span className="hidden md:inline text-white/80 text-sm mr-2">
                Welcome, <span className="font-semibold text-white">{user.name}</span>
              </span>
              <Link
                to="/welcome"
                className="px-4 py-2 rounded-lg text-white hover:bg-white/10 transition-all text-sm md:text-base"
              >
                Dashboard
              </Link>
              <button
                onClick={handleLogout}
                className="px-5 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white font-medium transition-all text-sm md:text-base shadow-md"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-5 py-2 rounded-lg bg-green-500 hover:bg-green-600 text-white font-medium transition-all text-sm md:text-base shadow-md"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="px-5 py-2 rounded-lg bg-cyan-400 hover:bg-cyan-500 text-white font-medium transition-all text-sm md:text-base shadow-md"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;