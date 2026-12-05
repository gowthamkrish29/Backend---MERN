import { Route, Routes } from "react-router-dom"

import Usememoprocess from "../Pages/Usememoprocess"
import Employee from "../Pages/Employee"
import Product from "../Pages/Product "
import User from "../Pages/User"
import Navbar from "../components/Navbar"

const AppRoutes = () => {
  return (
    <>

    <Navbar/>

      <Routes>

        <Route path="/" element={<Usememoprocess />} />

        <Route path="/employee" element={<Employee />} />

        <Route path="/product" product element={<Product />} />

        <Route path="/user" element={<User />} />

      </Routes>


    </>
  )
}

export default AppRoutes