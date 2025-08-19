import React, { createContext, useContext, useState, useEffect } from 'react';

// 1. Create Context
const MyContext = createContext();

// 2. Create Provider Component
const ContextProvider = ({ children }) => {
  const [info, setinfo] = useState({});
  const [loader, setloader] = useState(true);
  const [finalin, setfinalin] = useState('Delhi');

  async function weatherdata() {
    try {
      setloader(false);
      const fetchData = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=a27eb3d983db44b4b1073659241908&q=${finalin}&days=7&aqi=no&alerts=no`
      );
      const data = await fetchData.json();

      if (data.error) {
        setinfo({ error: data.error.message });
      } else {
        setinfo(data);
      }

      setloader(true);
    } catch (error) {
      setinfo({ error: "Something went wrong. Please try again." });
      setloader(true);
    }
  }

  useEffect(() => {
    weatherdata();
  }, [finalin]);

  const inn = (out) => {
    setfinalin(out);
  };

  // 3. Provide all states/functions via context
  return (
    <MyContext.Provider value={{ info, loader, inn }}>
      {children}
    </MyContext.Provider>
  );
};

// 4. Create a custom hook to use this context easily
const useWeatherContext = () => {
  return useContext(MyContext);
};

export { ContextProvider, useWeatherContext };
