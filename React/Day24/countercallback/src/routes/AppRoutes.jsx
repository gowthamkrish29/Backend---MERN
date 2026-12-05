import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Counter from "../pages/Counter"
import Employee from '../reactmemo/Employee'
import Navbar from '../components/Navbar'


const AppRoutes = () => {
  return (
    <>

    <Navbar/>

    <Routes>

    <Route path="/" element={<Counter/>}/>
    <Route path="/emp" element={<Employee/>}/>

    </Routes>

    </>
  )
}

export default AppRoutes