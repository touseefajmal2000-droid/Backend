// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function CompanyLogin({ setCompany }) {
//   const navigate = useNavigate();
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleCompanyLogin = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await fetch("http://localhost:5000/api/company/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, password }),
//       });

//       const data = await res.json();
//       if (!res.ok) {
//         alert(data.message || "Login failed");
//         return;
//       }

//       const companyData = { ...data.company, role: "company" };
//       localStorage.setItem("company", JSON.stringify(companyData));
//       setCompany(companyData); // update navbar state immediately

//       navigate("/company/profile");
//     } catch (err) {
//       console.error("Login error:", err);
//       alert("Something went wrong. See console.");
//     }
//   };

//   return (
//     <section className="min-h-screen flex items-center justify-center">
//       <div className="w-full max-w-md p-8 bg-white rounded shadow-lg">
//         <h2 className="text-2xl font-bold mb-4 text-center">Company Login</h2>
//         <form onSubmit={handleCompanyLogin} className="space-y-4">
//           <input type="email" placeholder="Email" className="w-full p-3 border rounded" value={email} onChange={(e) => setEmail(e.target.value)} required />
//           <input type="password" placeholder="Password" className="w-full p-3 border rounded" value={password} onChange={(e) => setPassword(e.target.value)} required />
//           <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Sign In</button>
//         </form>
//       </div>
//     </section>
//   );
// }



import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CompanyLogin({ setCompany }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleCompanyLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/company/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        alert(data.message || "Login failed");
        return;
      }

      // Prepare company data
      const companyData = { ...data.company, role: "company" };

      // ✅ Clear any previous admin
      localStorage.removeItem("admin");

      // ✅ Save logged-in company
      localStorage.setItem("company", JSON.stringify(companyData));

      // Update navbar state immediately
      setCompany(companyData);

      // Navigate to company profile (or chat page)
      navigate("/company/profile");
    } catch (err) {
      console.error("Login error:", err);
      alert("Something went wrong. See console.");
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md p-8 bg-white rounded shadow-lg">
        <h2 className="text-2xl font-bold mb-4 text-center">Company Login</h2>
        <form onSubmit={handleCompanyLogin} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 border rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 border rounded"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            Sign In
          </button>
        </form>
      </div>
    </section>
  );
}
