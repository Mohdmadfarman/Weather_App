import React from 'react'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Header from './Header'
import Homedata from './Homedata'
import Footer from './Footer'


function Home() {
   
  return (
    <div>
        <Header />
        <ToastContainer position="top-center" autoClose={3000} />
        <Homedata/>
       
        <Footer/>
        
      
    </div>
  )
}

export default Home
