import React from "react";

const Homedata = () => {
  return (
    <div
      id="home"
      className="w-full min-h-screen bg-gradient-to-br from-sky-500 via-blue-600 to-indigo-800 
                 text-white flex flex-col justify-center items-center px-6 py-12 sm:py-16"
    >
      {/* Title */}
      <h2
        className="text-white text-3xl sm:text-5xl md:text-7xl font-extrabold 
                   drop-shadow-lg text-center animate-pulse"
      >
        Welcome to Weatherly
      </h2>

      {/* Subtitle */}
      <p
        id="para"
        className="text-base sm:text-lg md:text-2xl text-center max-w-2xl mt-6 mb-10 opacity-90"
      >
        Your go-to app for accurate, real-time weather updates. Stay informed and
        plan your day with confidence.
      </p>
       {/* grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full max-w-6xl px-4 */}
      {/* Features Grid */}
      <div className="flex flex-row flex-wrap justify-center items-center gap-10 w-full ">
        {/* Card 1 */}
        <div
          id="ss"
          className="bg-white bg-opacity-10 p-6 rounded-2xl backdrop-blur-md shadow-lg text-center
                     hover:scale-105 hover:shadow-2xl transition transform duration-300"
        >
          <img
            src="https://cdn-icons-png.flaticon.com/512/1116/1116453.png"
            alt="Temperature"
            className="w-16 sm:w-20 mx-auto mb-4"
          />
          <h3 className="text-lg sm:text-xl font-semibold text-red-700">
            Live Temperature
          </h3>
          <p className="text-sm sm:text-base mt-2 text-orange-700">
            Get real-time temp updates of any city.
          </p>
        </div>

        {/* Card 2 */}
        <div
          id="ss"
          className="bg-white bg-opacity-10 p-6 rounded-2xl backdrop-blur-md shadow-lg text-center
                     hover:scale-105 hover:shadow-2xl transition transform duration-300"
        >
          <img
            src="https://cdn-icons-png.flaticon.com/512/4052/4052984.png"
            alt="Forecast"
            className="w-16 sm:w-20 mx-auto mb-4"
          />
          <h3 className="text-lg sm:text-xl font-semibold text-red-700">
            3-Day Forecast
          </h3>
          <p className="text-sm sm:text-base mt-2 text-orange-700">
            Plan with weekly weather predictions.
          </p>
        </div>

        {/* Card 3 */}
        <div
          id="ss"
          className="bg-white bg-opacity-10 p-6 rounded-2xl backdrop-blur-md shadow-lg text-center
                     hover:scale-105 hover:shadow-2xl transition transform duration-300"
        >
          <img
            src="https://cdn-icons-png.flaticon.com/512/1779/1779940.png"
            alt="Location"
            className="w-16 sm:w-20 mx-auto mb-4"
          />
          <h3 className="text-lg sm:text-xl font-semibold text-red-700">
            Location Based
          </h3>
          <p className="text-sm sm:text-base mt-2 text-orange-700">
            Automatically detect your location for results.
          </p>
        </div>
      </div>
       <div id='gap'></div>
    </div>
  );
};

export default Homedata;
