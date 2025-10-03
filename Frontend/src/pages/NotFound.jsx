// NotFound.jsx
import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 px-4">
      <h1 className="text-9xl font-extrabold text-gray-300">404</h1>
      <h2 className="text-3xl md:text-4xl font-bold mt-6 text-gray-800">
        Page Not Found
      </h2>
      <p className="mt-4 text-gray-600 text-center">
        Oops! The page you are looking for does not exist.
      </p>
      <Link
        to="/"
        className="mt-6 bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-3 rounded transition"
      >
        Go Back Home
      </Link>
    </div>
  );
};

export default NotFound;