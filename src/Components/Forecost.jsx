import React from 'react'
import { useWeatherContext } from './Context/MyContext';

function Forecost() {
    const { info} = useWeatherContext();
  console.log('forecost',info);
  
  return (
    <>
    <h1 id='forcast' className='text-2xl'>3 Days Forecast</h1>
    <div id='forcast'  className='w-full flex flex-row flex-wrap items-center justify-around gap-5'>
      
      
         { info?.forecast?.forecastday?.map((item, index) => (
            <div key={index} className="flex items-center flex-col justify-center w-[300px] bg-amber-700 h-[250px] rounded-md">
              <h2 className="text-xl font-semibold">Date: {item.date}</h2>
              <p>Condition: {item.day.condition.text}</p>
              <p>Max Temp: {item.day.maxtemp_c}°C</p>
              <p>Min Temp: {item.day.mintemp_c}°C</p>
              <img src={item.day.condition.icon} alt="icon" />
            </div>
          ))
      }

      
    </div>
    </>
  )
}

export default Forecost;
