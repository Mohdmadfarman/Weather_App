import React, { useEffect, useState } from 'react'


import { Route, Router, Routes } from 'react-router-dom'
import Home from './Components/Home'
import Weatherdata from './Components/Weatherdata'
import Error from './Components/Error'
import { ContextProvider } from './Components/Context/MyContext'

function App() {



  return (
    <>
    <ContextProvider>
      <Routes>
        <Route path='/' element={<Home />}/>
        
        <Route path='/data' element={<Weatherdata />}/>
       
        <Route path='*' element={<Error/>}/>

      </Routes>
      </ContextProvider>
    
    
 
    </>
  )
}

export default App
