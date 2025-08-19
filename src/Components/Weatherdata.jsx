import React from 'react'
import Header from './Header'
import Alldata from './Alldata'
import Footer from './Footer'
import Loader from './Loader'
import { useWeatherContext } from './Context/MyContext'

function Weatherdata() {
      const { loader } = useWeatherContext();
    // {info,inn,loader}
    
  return (
    <div>
        <Header />
        {loader ? <Alldata />:<Loader/>}
        
        <Footer/>
      
    </div>
  )
}

export default Weatherdata
