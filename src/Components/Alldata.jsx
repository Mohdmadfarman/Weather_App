import React from "react";
import Forecost from "./Forecost";
import { GoArrowLeft } from "react-icons/go";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useWeatherContext } from "./Context/MyContext";

function Alldata() {
    const { info} = useWeatherContext();
  const navigator = useNavigate();
  console.log(info);
  

  const back = () => {

    navigator("/");
  };

  return (
    <>
      <div className="w-full min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white p-4">
        <button
          onClick={back}
          className="text-white text-3xl mb-4 hover:scale-110 transition duration-300"
        >
          <GoArrowLeft />
        </button>

        {/* 🌐 Error Message if location not found */}
        {info?.error ? (
          <div className="w-full flex justify-center items-center h-[50vh]">
            <div className="bg-red-600 text-white px-6 py-4 rounded-lg shadow-lg text-center text-xl font-semibold animate-pulse">
              ❌ {info.error}
            </div>
          </div>
        ) : (
          <>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col lg:flex-row gap-8 items-center justify-center"
            >
              {/* Location Card */}
              <div
                id="item-box"
                className="bg-[#e86bf4f8] bg-opacity-20 backdrop-blur-md p-6 rounded-xl w-[90%] lg:w-[43%] shadow-lg text-white space-y-3 border border-white/30"
              >
                <h2 className="text-2xl text-orange-600 font-semibold border-b border-white/30 pb-2">
                  📍 Location Info
                </h2>
                <p className="text-2xl">
                  <strong>City:</strong> {info?.location?.name}
                </p>
                <p>
                  <strong>Region:</strong> {info?.location?.region}
                </p>
                <p>
                  <strong>Country:</strong> {info?.location?.country}
                </p>
                <p>
                  <strong>Local Time:</strong> {info?.location?.localtime}
                </p>
              </div>

              {/* Weather Card */}
              <div
                id="item-box"
                className="bg-white bg-opacity-20 backdrop-blur-md p-6 rounded-xl w-[90%] lg:w-[43%] shadow-lg text-white space-y-4 border border-white/30"
              >
                <h1 className="text-2xl text-orange-600 font-bold text-center">
                  🌤️ Current Weather
                </h1>

                <p>
                  <strong>Temperature:</strong> {info?.current?.temp_c}°C
                </p>
                <p>
                  <strong>Feels Like:</strong> {info?.current?.feelslike_c}°C
                </p>
                <p>
                  <strong>Humidity:</strong> {info?.current?.humidity}%
                </p>

                <div className="flex items-center gap-4">
                  <p>
                    <strong>Condition:</strong> {info?.current?.condition?.text}
                  </p>
                  <img
                    src={info?.current?.condition?.icon}
                    alt="weather-icon"
                    className="w-16 h-16"
                  />
                </div>
              </div>
            </motion.div>

            <div className="mt-10">
              <Forecost  />
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default Alldata;
