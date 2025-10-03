import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const LiveSearchConsultants = () => {
  const [query, setQuery] = useState("");
  const [consultants, setConsultants] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Fetch approved consultants from backend
  useEffect(() => {
    fetch("http://localhost:5000/api/consultants/approved")
      .then((res) => res.json())
      .then((data) => {
        setConsultants(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  // Filter consultants as user types
  useEffect(() => {
    if (query.trim() === "") {
      setFiltered([]);
      return;
    }
    const q = query.toLowerCase();
    setFiltered(
      consultants.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.service.toLowerCase().includes(q) ||
          c.qualification.toLowerCase().includes(q)
      )
    );
  }, [query, consultants]);

  return (
    <section className="bg-gray-50 py-12">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        {/* Search Bar */}
        <div className="flex justify-center mb-10">
          <div className="w-full md:w-2/3 relative">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="🔍 Search consultants..."
              className="w-full px-5 py-4 rounded-full shadow-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none text-gray-700 placeholder-gray-400 transition duration-300"
            />
          </div>
        </div>

        {/* Only show results when query is not empty */}
        {query.trim() !== "" && (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 transition-all duration-500">
            {loading ? (
              <p className="text-center text-gray-500 col-span-full">Loading...</p>
            ) : filtered.length > 0 ? (
              filtered.map((consultant) => (
                <div
                  key={consultant._id}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transform hover:-translate-y-2 cursor-pointer transition duration-300"
                  onClick={() => navigate(`/consultant-detail/${consultant._id}`)}
                >
                  <img
                    src={`http://localhost:5000${consultant.picture}` || "/default-avatar.png"}
                    alt={consultant.name}
                    className="w-full h-56 object-cover"
                  />
                  <div className="p-6 text-center">
                    <h2 className="text-2xl font-bold text-blue-700 mb-2">
                      {consultant.name}
                    </h2>
                    <p className="text-gray-600 font-medium">{consultant.service}</p>
                    <p className="text-gray-500 text-sm mt-1">{consultant.qualification}</p>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/consultant-detail/${consultant._id}`);
                      }}
                      className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition transform hover:scale-105"
                    >
                      Contact
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 col-span-full">No consultants found.</p>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default LiveSearchConsultants;
