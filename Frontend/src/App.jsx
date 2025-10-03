// import React, { useState } from "react";
// import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";

// // Components & Pages
// import Navbar from "./components/Navbar";
// import Home from "./Components/Home";
// import About from "./Components/About";
// import FindConsultant from "./components/FindConsultant";
// import Register from "./components/Register";
// import HeroSection from "./pages/HeroSection";
// import SearchBar from "./pages/SearchBar";
// import Login from "./pages/Login";
// import CreateAccount from "./pages/CreateAccount";
// import AdminLogin from "./pages/AdminLogin";
// import AdminPanel from "./components/AdminPanel";
// import CompanyRegister from "./pages/CompanyRegister";
// import ConsultantProfile from "./pages/ConsultantProfile";
// import CompanyProfile from "./pages/CompanyProfile";
// import ConsultantHiringPage from "./components/ConsultantHiringPage";
// import CompanyLogin from "./pages/CompanyLogin";
// import CompanyConsultants from "./pages/CompanyConsultants";
// import HiringPage from "./components/HiringPage";
// import CompanyDetail from "./components/CompanyDetail";
// import AdminConsultantDetail from "./pages/AdminConsultantDetail";

// // Chat components
// import Chat from "./components/Chat";
// import ConsultantChatPage from "./pages/ConsultantChatPage";

// function App() {
//   const location = useLocation();

//   // State for logged-in users
//   const [consultant, setConsultant] = useState(() => {
//     const saved = localStorage.getItem("consultant");
//     return saved ? JSON.parse(saved) : null;
//   });

//   const [company, setCompany] = useState(() => {
//     const saved = localStorage.getItem("company");
//     return saved ? JSON.parse(saved) : null;
//   });

//   // Hide Navbar on admin login/panel
//   const hideNavbarRoutes = ["/admin-login", "/admin-panel"];
//   const shouldHideNavbar = hideNavbarRoutes.includes(location.pathname);

//   return (
//     <>
//       {!shouldHideNavbar && (
//         <Navbar
//           consultant={consultant}
//           setConsultant={setConsultant}
//           company={company}
//           setCompany={setCompany}
//         />
//       )}

//       <Routes>
//         {/* Public Routes */}
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/findConsultant" element={<FindConsultant />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/HeroSection" element={<HeroSection />} />
//         <Route path="/SearchBar" element={<SearchBar />} />

//         {/* Consultant Routes */}
//         <Route path="/login" element={<Login setConsultant={setConsultant} />} />
//         <Route path="/createAccount" element={<CreateAccount />} />
//         <Route
//           path="/consultant/profile"
//           element={
//             consultant ? (
//               <ConsultantProfile consultant={consultant} />
//             ) : (
//               <Navigate to="/login" replace />
//             )
//           }
//         />
//         <Route
//           path="/consultant/hiring"
//           element={
//             consultant ? (
//               <ConsultantHiringPage consultant={consultant} />
//             ) : (
//               <Navigate to="/login" replace />
//             )
//           }
//         />
//         <Route
//           path="/consultant/chat"
//           element={
//             consultant ? (
//               <ConsultantChatPage consultant={consultant} />
//             ) : (
//               <Navigate to="/login" replace />
//             )
//           }
//         />

//         {/* Company Routes */}
//         <Route path="/company/register" element={<CompanyRegister />} />
//         <Route path="/company/login" element={<CompanyLogin setCompany={setCompany} />} />
//         <Route
//           path="/company/profile"
//           element={
//             company ? <CompanyProfile company={company} /> : <Navigate to="/company/login" replace />
//           }
//         />
//         <Route
//           path="/company/consultants"
//           element={
//             company ? <CompanyConsultants company={company} /> : <Navigate to="/company/login" replace />
//           }
//         />
//         <Route
//           path="/company/hiring"
//           element={
//             company ? <HiringPage company={company} /> : <Navigate to="/company/login" replace />
//           }
//         />
//         <Route
//           path="/company/chat"
//           element={company ? <Chat company={company} /> : <Navigate to="/company/login" replace />}
//         />

//         {/* Admin Routes */}
//         <Route path="/admin-login" element={<AdminLogin />} />
//         <Route path="/admin-panel" element={<AdminPanel />} />
//         <Route path="/admin/consultants/:id" element={<AdminConsultantDetail />} />
//         <Route path="/admin/companies/:id" element={<CompanyDetail />} />

//         {/* Catch-all redirect */}
//         <Route path="*" element={<Navigate to="/" replace />} />
//       </Routes>
//     </>
//   );
// }

// // Wrap App with BrowserRouter
// export default function AppWrapper() {
//   return (
//     <BrowserRouter>
//       <App />
//     </BrowserRouter>
//   );
// }





import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";

// Components & Pages
import Navbar from "./components/Navbar";
import Home from "./Components/Home";
import About from "./Components/About";
import FindConsultant from "./components/FindConsultant";
import Register from "./components/Register";
import HeroSection from "./pages/HeroSection";
import SearchBar from "./pages/SearchBar";
import Login from "./pages/Login";
import CreateAccount from "./pages/CreateAccount";
import AdminLogin from "./pages/AdminLogin";
import AdminPanel from "./components/AdminPanel";
import CompanyRegister from "./pages/CompanyRegister";
import ConsultantProfile from "./pages/ConsultantProfile";
import CompanyProfile from "./pages/CompanyProfile";
import ConsultantHiringPage from "./components/ConsultantHiringPage";
import CompanyLogin from "./pages/CompanyLogin";
import CompanyConsultants from "./pages/CompanyConsultants";
import HiringPage from "./components/HiringPage";
import CompanyDetail from "./components/CompanyDetail";
import AdminConsultantDetail from "./pages/AdminConsultantDetail";

// Chat components
// import Chat from "./components/Chat"; // No longer needed directly here
import ConsultantChatPage from "./pages/ConsultantChatPage";
// ✅ 1. IMPORT THE CORRECT COMPANY CHAT PAGE
import CompanyChatPage from "./pages/CompanyChatPage"; // Assuming it's in the 'pages' folder

function App() {
  const location = useLocation();

  // State for logged-in users
  const [consultant, setConsultant] = useState(() => {
    const saved = localStorage.getItem("consultant");
    return saved ? JSON.parse(saved) : null;
  });

  const [company, setCompany] = useState(() => {
    const saved = localStorage.getItem("company");
    return saved ? JSON.parse(saved) : null;
  });

  // Hide Navbar on admin login/panel
  const hideNavbarRoutes = ["/admin-login", "/admin-panel"];
  const shouldHideNavbar = hideNavbarRoutes.includes(location.pathname);

  return (
    <>
      {!shouldHideNavbar && (
        <Navbar
          consultant={consultant}
          setConsultant={setConsultant}
          company={company}
          setCompany={setCompany}
        />
      )}

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/findConsultant" element={<FindConsultant />} />
        <Route path="/register" element={<Register />} />
        <Route path="/HeroSection" element={<HeroSection />} />
        <Route path="/SearchBar" element={<SearchBar />} />

        {/* Consultant Routes */}
        <Route path="/login" element={<Login setConsultant={setConsultant} />} />
        <Route path="/createAccount" element={<CreateAccount />} />
        <Route
          path="/consultant/profile"
          element={
            consultant ? (
              <ConsultantProfile consultant={consultant} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/consultant/hiring"
          element={
            consultant ? (
              <ConsultantHiringPage consultant={consultant} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/consultant/chat"
          element={
            consultant ? (
              <ConsultantChatPage consultant={consultant} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        {/* Company Routes */}
        <Route path="/company/register" element={<CompanyRegister />} />
        <Route path="/company/login" element={<CompanyLogin setCompany={setCompany} />} />
        <Route
          path="/company/profile"
          element={
            company ? <CompanyProfile company={company} /> : <Navigate to="/company/login" replace />
          }
        />
        <Route
          path="/company/consultants"
          element={
            company ? <CompanyConsultants company={company} /> : <Navigate to="/company/login" replace />
          }
        />
        <Route
          path="/company/hiring"
          element={
            company ? <HiringPage company={company} /> : <Navigate to="/company/login" replace />
          }
        />
        
        {/* ✅ 2. FIX THE COMPANY CHAT ROUTE */}
        <Route
          path="/company/chat"
          element={company ? <CompanyChatPage /> : <Navigate to="/company/login" replace />}
        />

        {/* Admin Routes */}
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin-panel" element={<AdminPanel />} />
        <Route path="/admin/consultants/:id" element={<AdminConsultantDetail />} />
        <Route path="/admin/companies/:id" element={<CompanyDetail />} />

        {/* Catch-all redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

// Wrap App with BrowserRouter
export default function AppWrapper() {
  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
}