// // import React, { useEffect, useState } from "react";
// // import Chat from "../components/Chat";
// // import axios from "axios";

// // const CompanyChatPage = () => {
// //   const [company, setCompany] = useState(null);
// //   const [admin, setAdmin] = useState(null);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState(null);

// //   // Load company data from localStorage
// //   useEffect(() => {
// //     const stored = localStorage.getItem("company");
// //     console.log("Stored company data:", stored);
    
// //     if (stored) {
// //       try {
// //         const parsedCompany = JSON.parse(stored);
// //         console.log("Parsed company:", parsedCompany);
// //         setCompany(parsedCompany);
// //       } catch (err) {
// //         console.error("Failed to parse company:", err);
// //         setError("Failed to load company data");
// //         setLoading(false);
// //       }
// //     } else {
// //       setError("No company logged in");
// //       setLoading(false);
// //     }
// //   }, []);

// //   // Fetch admin info from database
// //   useEffect(() => {
// //     const fetchAdmin = async () => {
// //       try {
// //         console.log("Fetching admin info...");
// //         const res = await axios.get("http://localhost:5000/api/messages/admin-info");
// //         console.log("Admin fetched:", res.data);
// //         setAdmin(res.data);
// //       } catch (err) {
// //         console.error("Failed to fetch admin:", err);
// //         setError("Failed to load admin information");
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     if (company) {
// //       fetchAdmin();
// //     }
// //   }, [company]);

// //   if (loading) {
// //     return (
// //       <div className="flex items-center justify-center h-screen">
// //         <div className="text-center">
// //           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
// //           <p className="text-gray-500 text-lg">Loading chat...</p>
// //         </div>
// //       </div>
// //     );
// //   }

// //   if (error) {
// //     return (
// //       <div className="flex items-center justify-center h-screen">
// //         <div className="text-center">
// //           <p className="text-red-500 text-lg mb-4">{error}</p>
// //           <button
// //             onClick={() => window.location.reload()}
// //             className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
// //           >
// //             Retry
// //           </button>
// //         </div>
// //       </div>
// //     );
// //   }

// //   if (!company) {
// //     return (
// //       <div className="flex items-center justify-center h-screen">
// //         <p className="text-red-500 text-lg">Please log in to access chat</p>
// //       </div>
// //     );
// //   }

// //   if (!admin) {
// //     return (
// //       <div className="flex items-center justify-center h-screen">
// //         <div className="text-center">
// //           <p className="text-yellow-500 text-lg mb-4">Admin information not available</p>
// //           <button
// //             onClick={() => window.location.reload()}
// //             className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
// //           >
// //             Retry
// //           </button>
// //         </div>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="flex h-screen bg-gray-100">
// //       {/* Sidebar */}
// //       <div className="w-80 bg-white border-r shadow-sm overflow-y-auto">
// //         <div className="p-4 bg-blue-600 text-white font-bold text-xl">
// //           Messages
// //         </div>
        
// //         {/* Admin Chat Item */}
// //         <div className="p-4 border-b bg-blue-50 border-l-4 border-l-blue-600">
// //           <div className="font-semibold text-gray-800">{admin.name}</div>
// //           <div className="text-sm text-gray-500">{admin.email}</div>
// //           <div className="text-xs text-gray-400 mt-1">Support & Assistance</div>
// //         </div>
// //       </div>

// //       {/* Chat Window */}
// //       <div className="flex-1 flex items-center justify-center p-6">
// //         <div className="w-full max-w-4xl h-full">
// //           <Chat
// //             chatUser={admin}
// //             chatUserRole="admin"
// //           />
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default CompanyChatPage;


// import React, { useEffect, useState } from "react";
// import Chat from "../components/Chat";
// import axios from "axios";

// const CompanyChatPage = () => {
//   const [company, setCompany] = useState(null);
//   const [admin, setAdmin] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   // Load company from localStorage
//   useEffect(() => {
//     const storedCompany = localStorage.getItem("company");
//     if (storedCompany) {
//       try {
//         setCompany(JSON.parse(storedCompany));
//       } catch (err) {
//         console.error("Failed to parse company:", err);
//         setError("Failed to load company data");
//       }
//     } else {
//       setError("No company logged in");
//     }
//   }, []);

//   // Fetch admin info once company is loaded
//   useEffect(() => {
//     const fetchAdmin = async () => {
//       if (!company) return;
//       setLoading(true);
//       try {
//         const res = await axios.get("http://localhost:5000/api/messages/admin-info");

//         if (!res.data) {
//           setError("Admin not found");
//         } else {
//           // Normalize response
//           const payload = res.data;
//           const adminUser = payload.chatUser || payload;

//           setAdmin({
//             _id: payload.chatUserId || adminUser._id,
//             name: adminUser.name,
//             email: adminUser.email,
//             role: payload.chatUserRole || adminUser.role || "admin",
//           });
//         }
//       } catch (err) {
//         console.error("Failed to fetch admin:", err.response?.data || err.message);
//         setError("Failed to load admin information");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchAdmin();
//   }, [company]);

//   // Render loading
//   if (loading) {
//     return (
//       <div className="flex items-center justify-center h-screen">
//         <p className="text-gray-500">Loading chat...</p>
//       </div>
//     );
//   }

//   // Render error
//   if (error) {
//     return (
//       <div className="flex items-center justify-center h-screen">
//         <div className="text-center">
//           <p className="text-red-500 text-lg mb-4">{error}</p>
//           <button
//             onClick={() => window.location.reload()}
//             className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
//           >
//             Retry
//           </button>
//         </div>
//       </div>
//     );
//   }

//   // Render chat
//   return (
//     <div className="flex h-screen bg-gray-100">
//       {/* Sidebar */}
//       <div className="w-80 bg-white border-r shadow-sm overflow-y-auto">
//         <div className="p-4 bg-blue-600 text-white font-bold text-xl">Messages</div>
//         {admin && (
//           <div className="p-4 border-b bg-blue-50 border-l-4 border-l-blue-600 cursor-pointer">
//             <div className="font-semibold text-gray-800">{admin.name}</div>
//             <div className="text-sm text-gray-500">{admin.email}</div>
//             <div className="text-xs text-gray-400 mt-1">Support & Assistance</div>
//           </div>
//         )}
//       </div>

//       {/* Chat Window */}
//       <div className="flex-1 flex items-center justify-center p-6">
//         <div className="w-full max-w-4xl h-full">
//           {admin ? (
//             <Chat chatUser={admin} chatUserId={admin._id} chatUserRole={admin.role} />
//           ) : (
//             <p className="text-gray-500 text-center">Loading admin chat...</p>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CompanyChatPage;


import React, { useEffect, useState } from "react";
import Chat from "../components/Chat";
import axios from "axios";

const CompanyChatPage = () => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAdmin = async () => {
      const storedCompany = localStorage.getItem("company");
      if (!storedCompany) {
        setError("No company is logged in. Please log in to chat.");
        setLoading(false);
        return;
      }

      try {
        const res = await axios.get("http://localhost:5000/api/messages/admin-info");
        if (res.data && res.data._id) {
          setAdmin(res.data);
        } else {
          setError("Could not find admin user information.");
        }
      } catch (err) {
        console.error("Failed to fetch admin:", err.response?.data || err.message);
        setError("Failed to load admin information.");
      } finally {
        setLoading(false);
      }
    };

    fetchAdmin();
  }, []);

  if (loading) {
    return <div className="flex items-center justify-center h-screen"><p>Loading chat...</p></div>;
  }

  if (error) {
    return <div className="flex items-center justify-center h-screen"><p className="text-red-500">{error}</p></div>;
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <div className="w-80 bg-white border-r shadow-sm">
        <div className="p-4 bg-blue-600 text-white font-bold text-xl">Messages</div>
        {admin && (
          <div className="p-4 border-b bg-blue-50 border-l-4 border-l-blue-600">
            <div className="font-semibold text-gray-800">{admin.name}</div>
            <div className="text-sm text-gray-500">{admin.email}</div>
          </div>
        )}
      </div>
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-4xl h-full">
          {admin ? (
            <Chat chatUser={admin} chatUserRole="admin" />
          ) : (
            <div className="text-center text-red-500">Error: Admin data is missing.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CompanyChatPage;