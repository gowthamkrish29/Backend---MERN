import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = ({carts = []}) => {
  return (
    <>

    <div className='flex justify-between p-5 bg-black text-white'>
        <div className='mx-4'>
            LOGO
        </div>

        <div className='flex gap-10 mx-4 '>
            <Link to="/" >Menu</Link>
            
            <Link to="/shop" > Cart({carts.length}) </Link>

            <Link to="/expense" >Expense </Link>
        </div>
    </div>

    </>
  )
}

export default Navbar