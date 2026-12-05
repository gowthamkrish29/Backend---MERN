import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <>

    <div className='flex justify-between p-4 bg-black text-white  shadow-white'>
        <div className='mx-10'>
            LOGO
        </div>

        <div className='flex gap-10 mx-10'> 
            <NavLink className={({isActive})=> isActive ? "border border-white p-1 rounded-sm" : "border-black"} to="/" element="counter">Counter</NavLink>
            <NavLink className={({isActive})=> isActive ? "border border-white p-1 rounded-sm" : "border-black"} to="/emp" element="emp">Emplyoee</NavLink>
        </div>
    </div>

    </>
  )
}

export default Navbar