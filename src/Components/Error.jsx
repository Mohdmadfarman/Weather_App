
import React from "react";
import { AlertTriangle } from "lucide-react"; // nice error icon

function Error({ message = "Something went wrong!" }) {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-r from-red-100 via-red-200 to-red-300 text-center px-4">
      <div className="bg-white shadow-lg rounded-2xl p-8 max-w-md w-full">
        <AlertTriangle className="text-red-500 w-16 h-16 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-red-600 mb-2">Oops!</h1>
        <p className="text-gray-700 mb-6">{message}</p>
        <button
          onClick={() => window.location.reload()}
          className="px-6 py-2 bg-red-500 text-white rounded-xl shadow hover:bg-red-600 transition-all"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}

export default Error;
