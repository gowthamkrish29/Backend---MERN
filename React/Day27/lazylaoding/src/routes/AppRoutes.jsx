import React, { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'

const Product = lazy(() => import('../pages/Product'))

const Expense = lazy(() => import('../pages/Expense'))
const Shopping = lazy(() => import('../pages/Shopping'))



// import Product from '../pages/Product'
// import Global from "../pages/Global"
// import Expense from "../pages/Expense"
// import Shopping from "../pages/Shopping"
// import Lazyloaded from '../pages/Lazyloaded'
import Navbar from '../components/Navbar'

const AppRoutes = ({carts , setCarts}) => {
  return (
    <>

      

      <Suspense fallback={<h1 className='text-center m-10 text-2xl font-bold text-red-500'>Loading...</h1>}>

        <Routes>

          <Route path="/" element={<Product carts={carts} setCarts={setCarts}/>} />

          
          <Route path="/shop" element={<Shopping carts={carts}/>} />

          <Route path="/expense" element={<Expense />} />

        </Routes>

      </Suspense>



    </>
  )


}

export default AppRoutes