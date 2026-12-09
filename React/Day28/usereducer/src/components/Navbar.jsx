import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
    return (
        <>

            <div className='flex justify-between bg-green-950 p-4 text-white font-bold'>
                <div className='mx-6'>
                    Logo
                </div>

                <div className='flex gap-5 mx-6'>
                    <Link to="/" element="student" className='hover:text-amber-400'>Student</Link>
                    <Link to="/timer" element="timer" className='hover:text-amber-400'>Timer</Link>
                    <Link to="/fetch" element="fetch" className='hover:text-amber-400'>Fetch</Link>
                </div>
            </div>

        </>
    )
}

export default Navbar