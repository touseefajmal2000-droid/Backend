// // src/pages/AdminLogin.jsx
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";

// const AdminLogin = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [newPassword, setNewPassword] = useState("");
//   const [mode, setMode] = useState("login"); // "login" or "reset"
//   const navigate = useNavigate();

//   // ✅ Handle Login
//   const handleLogin = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await axios.post("http://localhost:5000/api/admin/auth/login", {
//         email,
//         password,
//       });

//       localStorage.setItem("admin", JSON.stringify(res.data.admin));
//       localStorage.setItem("token", res.data.token);

//       navigate("/admin-panel");
//     } catch (err) {
//       alert(err.response?.data?.message || "❌ Login failed");
//     }
//   };

//   // ✅ Handle Password Reset
//   const handleReset = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await axios.post("http://localhost:5000/api/admin/auth/forgot-password", {
//         email,
//         newPassword,
//       });
//       alert(res.data.message);
//       setMode("login"); // Reset hone ke baad wapis login page pe
//     } catch (err) {
//       alert(err.response?.data?.message || "❌ Failed to reset password");
//     }
//   };

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gray-100">
//       <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
//         <h2 className="text-2xl font-bold mb-6 text-center">
//           {mode === "login" ? "Admin Login" : "Reset Password"}
//         </h2>

//         {mode === "login" ? (
//           <form onSubmit={handleLogin} className="space-y-4">
//             <input
//               type="email"
//               placeholder="Admin Email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               className="w-full p-3 border rounded-lg"
//               required
//             />
//             <input
//               type="password"
//               placeholder="Admin Password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               className="w-full p-3 border rounded-lg"
//               required
//             />
//             <button
//               type="submit"
//               className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700"
//             >
//               Login
//             </button>
//             <p
//               onClick={() => setMode("reset")}
//               className="text-sm text-blue-600 cursor-pointer text-center"
//             >
//               Forgot Password?
//             </p>
//           </form>
//         ) : (
//           <form onSubmit={handleReset} className="space-y-4">
//             <input
//               type="email"
//               placeholder="Admin Email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               className="w-full p-3 border rounded-lg"
//               required
//             />
//             <input
//               type="password"
//               placeholder="New Password"
//               value={newPassword}
//               onChange={(e) => setNewPassword(e.target.value)}
//               className="w-full p-3 border rounded-lg"
//               required
//             />
//             <button
//               type="submit"
//               className="w-full bg-green-600 text-white p-3 rounded-lg hover:bg-green-700"
//             >
//               Reset Password
//             </button>
//             <p
//               onClick={() => setMode("login")}
//               className="text-sm text-blue-600 cursor-pointer text-center"
//             >
//               Back to Login
//             </p>
//           </form>
//         )}
//       </div>
//     </div>
//   );
// };

// export default AdminLogin;



import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [mode, setMode] = useState("login"); // "login" or "reset"
  const navigate = useNavigate();

  // ✅ Handle Admin Login
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/admin/auth/login", {
        email,
        password,
      });

      // Clear any previous company
      localStorage.removeItem("company");

      // Save logged-in admin and token
      localStorage.setItem("admin", JSON.stringify(res.data.admin));
      localStorage.setItem("token", res.data.token);

      navigate("/admin-panel");
    } catch (err) {
      alert(err.response?.data?.message || "❌ Login failed");
    }
  };

  // ✅ Handle Password Reset
  const handleReset = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/admin/auth/forgot-password", {
        email,
        newPassword,
      });
      alert(res.data.message);
      setMode("login"); // Reset back to login
    } catch (err) {
      alert(err.response?.data?.message || "❌ Failed to reset password");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">
          {mode === "login" ? "Admin Login" : "Reset Password"}
        </h2>

        {mode === "login" ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="email"
              placeholder="Admin Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 border rounded-lg"
              required
            />
            <input
              type="password"
              placeholder="Admin Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 border rounded-lg"
              required
            />
            <button
              type="submit"
              className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700"
            >
              Login
            </button>
            <p
              onClick={() => setMode("reset")}
              className="text-sm text-blue-600 cursor-pointer text-center"
            >
              Forgot Password?
            </p>
          </form>
        ) : (
          <form onSubmit={handleReset} className="space-y-4">
            <input
              type="email"
              placeholder="Admin Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 border rounded-lg"
              required
            />
            <input
              type="password"
              placeholder="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full p-3 border rounded-lg"
              required
            />
            <button
              type="submit"
              className="w-full bg-green-600 text-white p-3 rounded-lg hover:bg-green-700"
            >
              Reset Password
            </button>
            <p
              onClick={() => setMode("login")}
              className="text-sm text-blue-600 cursor-pointer text-center"
            >
              Back to Login
            </p>
          </form>
        )}
      </div>
    </div>
  );
};

export default AdminLogin;
