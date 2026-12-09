import React from 'react'
import Navbar from '../components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Students from '../pages/Students'
import Timer from '../pages/Timer'
import Fetch from '../pages/Fetch'

const AppRoutes = () => {
  return (
    <>

    <Navbar/>

    <Routes>
        <Route path="/" element={<Students/>}/>
        <Route path='/timer' element={<Timer/>} />
        <Route path='/fetch' element={<Fetch/>} />
    </Routes>
    
    
    </>
  )
}

export default AppRoutes