import React, { useRef, useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Logo from "../assets/Logo.png";

const getUserFromStorage = () => {
  const rawCompany = localStorage.getItem("company");
  const rawConsultant = localStorage.getItem("consultant");

  if (rawCompany)
    try {
      return JSON.parse(rawCompany);
    } catch {}
  if (rawConsultant)
    try {
      return JSON.parse(rawConsultant);
    } catch {}
  return null;
};

const Navbar = ({ consultant, setConsultant, company, setCompany }) => {
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const menuRef = useRef(null);

  const user = consultant || company;
  const role = user?.role?.toLowerCase();

  const handleLogout = () => {
    localStorage.removeItem("consultant");
    localStorage.removeItem("company");
    setConsultant && setConsultant(null);
    setCompany && setCompany(null);
    setDropdownOpen(false);
    navigate("/", { replace: true });
  };

  useEffect(() => {
    const onClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target))
        setDropdownOpen(false);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const linkClasses = ({ isActive }) =>
    isActive
      ? "text-blue-600 font-semibold border-b-2 border-blue-600"
      : "text-gray-700 hover:text-blue-600 transition";

  return (
    <nav className="flex items-center justify-between px-8 py-4 shadow-md bg-white relative">
      {/* Logo */}
      <div
        className="flex items-center gap-3 cursor-pointer"
        onClick={() => navigate("/")}
      >
        <img className="h-12 w-12 object-cover" src={Logo} alt="Logo" />
        <span className="text-2xl font-bold text-blue-700">Wiznex</span>
      </div>

      {/* Center Links */}
      <ul className="flex space-x-8 mx-auto items-center">
        <li>
          <NavLink to="/" className={linkClasses}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/about" className={linkClasses}>
            About
          </NavLink>
        </li>

        {/* Public Find Consultant link */}
        <li>
          <NavLink to="/findConsultant" className={linkClasses}>
            Find Consultant
          </NavLink>
        </li>

        {!user && (
          <>
            <li>
              <NavLink to="/register" className={linkClasses}>
                Register as Consultant
              </NavLink>
            </li>
            <li>
              <NavLink to="/company/register" className={linkClasses}>
                Register as Company
              </NavLink>
            </li>
          </>
        )}
      </ul>

      {/* Right Side: Login button or dropdown */}
      <div ref={menuRef}>
        {!user ? (
          <button
            onClick={() => navigate("/login")}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Login
          </button>
        ) : (
          <div className="relative inline-block">
            <button
              onClick={() => setDropdownOpen((s) => !s)}
              className="bg-gray-100 px-4 py-2 rounded-lg border hover:bg-gray-200 transition"
            >
              {user.name || user.email}
            </button>

           {dropdownOpen && role === "consultant" && (
  <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-lg border py-2 z-50">
    <button
      onClick={() => {
        setDropdownOpen(false);
        navigate("/consultant/profile", { replace: true });
      }}
      className="block w-full text-left px-4 py-2 hover:bg-gray-100"
    >
      Consultant Profile
    </button>

    <button
      onClick={() => {
        setDropdownOpen(false);
        navigate("/consultant/hiring", { replace: true });
      }}
      className="block w-full text-left px-4 py-2 hover:bg-gray-100"
    >
      Projects
    </button>

    {/* ✅ Chat button */}
    <button
      onClick={() => {
        setDropdownOpen(false);
        navigate("/consultant/chat", { replace: true });
      }}
      className="block w-full text-left px-4 py-2 hover:bg-gray-100"
    >
      Chat
    </button>

    <button
      onClick={handleLogout}
      className="block w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100"
    >
      Logout
    </button>
  </div>
)}


            {dropdownOpen && role === "company" && (
              <div className="absolute right-0 mt-2 w-52 bg-white shadow-lg rounded-lg border py-2 z-50">
                <button
                  onClick={() => {
                    setDropdownOpen(false);
                    navigate("/company/profile", { replace: true });
                  }}
                  className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                >
                  Company Profile
                </button>
                <button
                  onClick={() => {
                    setDropdownOpen(false);
                    navigate("/company/hiring", { replace: true });
                  }}
                  className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                >
                  Hiring
                </button>
                <button
                  onClick={() => {
                    setDropdownOpen(false);
                    navigate("/company/chat", { replace: true }); // <-- navigate to chat page
                  }}
                  className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                >
                  Chat
                </button>

                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
