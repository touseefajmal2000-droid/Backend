import React, { useState } from "react";
// import { FaGoogle, FaApple } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import adminicon from "../assets/Adminicon.png";

const Login = ({ setConsultant, setCompany }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(
        "http://localhost:5000/api/consultantAuth/login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "❌ Invalid credentials");
        return;
      }

      // Add role for Navbar handling
      const userData = { ...data.consultant, role: "consultant" };

      // Clear old company data if exists
      localStorage.removeItem("company");
      localStorage.setItem("consultant", JSON.stringify(userData));
      setConsultant(userData);

      // Navigate to consultant profile (Navbar will show Home, About + dropdown)
      navigate("/consultant/profile", { replace: true });
    } catch (err) {
      console.error("Login error:", err);
      alert("❌ Something went wrong.");
    }
  };

  const handleCompanyLogin = () => {
    // Clear old consultant data
    localStorage.removeItem("consultant");
    navigate("/company/login", { replace: true });
  };

  // const handleGoogleSignIn = () => alert("Google Sign-In clicked!");
  // const handleAppleSignIn = () => alert("Apple Sign-In clicked!");
  const handleAdminLogin = () => navigate("/admin-login", { replace: true });

  return (
    <section className="bg-white min-h-screen flex items-center justify-center px-6 py-8">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-xl p-8 space-y-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 text-center">
            Sign in to your account
          </h1>

          <form className="space-y-4" onSubmit={handleLogin}>
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-900">
                Your email
              </label>
              <input
                type="email"
                placeholder="name@company.com"
                required
                className="w-full p-3 rounded-lg border border-gray-300 bg-gray-50 focus:ring-blue-500 focus:border-blue-500"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-gray-900">
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                required
                className="w-full p-3 rounded-lg border border-gray-300 bg-gray-50 focus:ring-blue-500 focus:border-blue-500"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember"
                  type="checkbox"
                  className="w-4 h-4 border border-gray-300 rounded bg-gray-50 focus:ring-3 focus:ring-blue-300"
                />
                <label htmlFor="remember" className="ml-2 text-sm text-gray-500">
                  Remember me
                </label>
              </div>
              <a
                href="#"
                className="text-sm font-medium text-blue-600 hover:underline"
              >
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Login
            </button>
          </form>

          <div className="flex flex-col gap-4 mt-4">
            {/* <button
              onClick={handleGoogleSignIn}
              className="w-full flex items-center justify-center gap-3 border border-gray-300 rounded-lg py-2.5 hover:bg-gray-100 transition"
            >
              <FaGoogle className="text-red-500 text-xl" /> Sign in with Google
            </button>
            <button
              onClick={handleAppleSignIn}
              className="w-full flex items-center justify-center gap-3 border border-gray-300 rounded-lg py-2.5 hover:bg-gray-100 transition"
            >
              <FaApple className="text-black text-xl" /> Sign in with Apple
            </button> */}
            <button
              onClick={handleAdminLogin}
              className="w-full flex items-center justify-center gap-3 border border-gray-300 rounded-lg py-2.5 hover:bg-gray-100 transition"
            >
              <img src={adminicon} alt="Admin Panel" className="w-6 h-6" />
              <span className="text-black text-lg font-medium">
                Sign in Admin Panel
              </span>
            </button>
            <button
              onClick={handleCompanyLogin}
              className="w-full flex items-center justify-center gap-3 border border-gray-300 rounded-lg py-2.5 hover:bg-gray-100 transition"
            >
              <span className="text-black text-lg font-medium">
                Sign in as Company
              </span>
            </button>
          </div>

          <div className="flex items-center my-4">
            <hr className="flex-grow border-gray-300" />
            <span className="px-3 text-gray-500">or</span>
            <hr className="flex-grow border-gray-300" />
          </div>

          <p className="text-sm text-gray-500 text-center">
            Don’t have an account yet?{" "}
            <span
              onClick={() => navigate("/createAccount", { replace: true })}
              className="font-medium text-blue-600 hover:underline cursor-pointer"
            >
              Create Account
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Login;
