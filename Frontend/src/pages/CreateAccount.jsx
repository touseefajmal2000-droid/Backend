// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const CreateAccount = () => {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({
//       ...formData,
//       [name]: value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (formData.password !== formData.confirmPassword) {
//       alert("❌ Passwords do not match!");
//       return;
//     }

//     try {
//       const res = await fetch("http://localhost:5000/api/consultantAuth/register", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(formData),
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         alert(data.error || "❌ Failed to create account");
//         return;
//       }

//       alert("✅ Account created successfully!");
//       navigate("/login");
//     } catch (err) {
//       console.error("Error creating account:", err);
//       alert("❌ Something went wrong.");
//     }
//   };

//   return (
//     <section className="bg-gray-50 min-h-screen flex items-center justify-center px-6 py-8">
//       <div className="w-full max-w-md">
//         <div className="bg-white rounded-xl shadow-xl p-8 space-y-6"> 
//           <h1 className="text-2xl md:text-3xl font-bold text-black text-center">
//             Create Your Account
//           </h1>

//           {/* Signup Form */}
//           <form className="space-y-4" onSubmit={handleSubmit}>
//             {/* Name */}
//             <div>
//               <label className="block mb-2 text-black">Full Name</label>
//               <input
//                 type="text"
//                 name="name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 placeholder="John Doe"
//                 required
//                 className="w-full p-3 rounded-lg border"
//               />
//             </div>

//             {/* Email */}
//             <div>
//               <label className="block mb-2 text-sm font-medium text-black">
//                 Email
//               </label>
//               <input
//                 type="email"
//                 name="email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 placeholder="name@company.com"
//                 required
//                 className="w-full p-3 rounded-lg border"
//               />
//             </div>

//             {/* Password */}
//             <div>
//               <label className="block mb-2 text-sm font-medium text-black">
//                 Password
//               </label>
//               <input
//                 type="password"
//                 name="password"
//                 value={formData.password}
//                 onChange={handleChange}
//                 placeholder="••••••••"
//                 required
//                 className="w-full p-3 rounded-lg border"
//               />
//             </div>

//             {/* Confirm Password */}
//             <div>
//               <label className="block mb-2 text-sm font-medium text-black">
//                 Confirm Password
//               </label>
//               <input
//                 type="password"
//                 name="confirmPassword"
//                 value={formData.confirmPassword}
//                 onChange={handleChange}
//                 placeholder="••••••••"
//                 required
//                 className="w-full p-3 rounded-lg border"
//               />
//             </div>

//             <button
//               type="submit"
//               className="w-full py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
//             >
//               Create Account
//             </button>
//           </form>

//           <p className="text-sm text-gray-500 text-center">
//             Already have an account?{" "}
//             <a
//               href="/login"
//               className="font-medium text-blue-600 hover:underline"
//             >
//               Sign in
//             </a>
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default CreateAccount;


import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CreateAccount = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value.trimStart(), // prevent leading spaces
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("❌ Passwords do not match!");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/consultantAuth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "❌ Failed to create account");
        return;
      }

      alert("✅ Account created successfully!");
      navigate("/login");
    } catch (err) {
      console.error("Error creating account:", err);
      alert("❌ Something went wrong.");
    }
  };

  return (
    <section className="bg-gray-50 min-h-screen flex items-center justify-center px-6 py-8">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-xl shadow-xl p-8 space-y-6"> 
          <h1 className="text-2xl md:text-3xl font-bold text-black text-center">
            Create Your Account
          </h1>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block mb-2 text-black">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                required
                className="w-full p-3 rounded-lg border"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-black">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="name@company.com"
                required
                className="w-full p-3 rounded-lg border"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-black">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
                className="w-full p-3 rounded-lg border"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-black">
                Confirm Password
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="••••••••"
                required
                className="w-full p-3 rounded-lg border"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Create Account
            </button>
          </form>

          <p className="text-sm text-gray-500 text-center">
            Already have an account?{" "}
            <span
              onClick={() => navigate("/login")}
              className="font-medium text-blue-600 hover:underline cursor-pointer"
            >
              Sign in
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default CreateAccount;
