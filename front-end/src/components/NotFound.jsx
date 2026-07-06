import React from "react";
import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4 text-center">
      <div className="max-w-md">
        {/* Big Error Code */}
        <h1 className="text-9xl font-black text-blue-600">404</h1>

        {/* Heading */}
        <p className="mt-4 text-2xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          Page Not Found
        </p>

        {/* Description */}
        <p className="mt-4 text-gray-500">
          The page you are looking for does not exist or has been moved.
        </p>

        <button
          onClick={() => navigate("/", { replace: true })}
          className="mt-6 inline-block rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200 cursor-pointer"
        >
          Go Back Home
        </button>
      </div>
    </div>
  );
};

export default NotFound;
