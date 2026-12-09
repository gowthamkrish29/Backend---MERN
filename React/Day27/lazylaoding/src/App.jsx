import React, { useState } from 'react'
import AppRoutes from './routes/AppRoutes'
import Navbar from './components/Navbar'

const App = () => {

  const [carts , setCarts] = useState([])

  return (
    <>

    <Navbar carts={carts}/>

    <AppRoutes carts={carts} setCarts={setCarts}/>


    </>
  )
}

export default App