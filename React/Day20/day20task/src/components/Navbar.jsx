import React, { useContext } from 'react'
import { Link, NavLink } from 'react-router-dom'
import ThemeContext from '../context/ThemeContext'

const Navbar = () => {

  const {theme , handleChange} = useContext(ThemeContext)

  return (
    <>

    <div className={theme ? "bg-black text-white flex justify-between border-b-1 py-4 font-bold" : "bg-white text-black flex justify-between border-b-1 py-4 font-bold"}>
      <div className='mx-10'>
        Logo
      </div>

      <div className='flex gap-10 justify-center text-center mx-10'>
       <NavLink to="/" className={({isActive})=>isActive ? "bg-amber-300 p-1 rounded-lg" : ""}>Home</NavLink>

       <NavLink to="/about" className={({isActive})=>isActive ? "bg-amber-300  p-1 rounded-lg" : ""}>About</NavLink>

       <NavLink to="/contact" className={({isActive})=>isActive ? "bg-amber-300 p-1 rounded-lg" : ""}>Contact</NavLink>

       <button onClick={handleChange}>{theme ? "Light" : "Dark"}</button>
        
      </div>


    </div>


    </>
  )
}

export default Navbar