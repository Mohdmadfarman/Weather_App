import React, { useState } from "react";
import { toast } from "react-toastify";
import Img from "../assets/logo.png";
import { FaSearch } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useWeatherContext } from "./Context/MyContext";

function Header() {
  const { inn } = useWeatherContext();
  const navigator = useNavigate();
  const [input, setinput] = useState("");

  function move() {
    if (!input || input.trim() === "") {
      toast.error("⚠️ Please enter a valid input");
    } else {
      inn(input);
      navigator("/data");
      toast.success("✅ Searching for weather...");
      setinput("");
    }
  }

  return (
    <header className="w-full bg-sky-500 px-4 sm:px-8 py-3 flex flex-col sm:flex-row justify-between items-center shadow-md">
      {/* Logo & Title */}
      <div className="flex items-center gap-2 mb-3 sm:mb-0">
        <img id="logo" src={Img} alt="Logo" className="w-12 sm:w-14" />
        <h1 className="text-2xl sm:text-3xl font-semibold text-white italic">
          Weather
        </h1>
      </div>

      {/* Search Bar */}
      <div id="box" className="flex w-full sm:w-auto items-center gap-2">
        <input
          className="flex-1 sm:flex-none rounded-md px-3 py-2 text-sm sm:text-base w-full sm:w-64 
                     bg-sky-100 text-sky-800 placeholder-sky-600
                     focus:outline-none focus:ring-2 focus:ring-white focus:bg-white"
          type="text"
          value={input}
          onChange={(e) => setinput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") move();
          }}
          placeholder="Enter your city"
        />

        <button
          onClick={move}
          className="p-2 sm:px-4 bg-white text-sky-600 font-semibold rounded-md 
                     hover:bg-sky-600 hover:text-white transition duration-200"
        >
          <FaSearch size={18} />
        </button>
      </div>
      <div id="gap1"></div>
    </header>
  );
}

export default Header;
