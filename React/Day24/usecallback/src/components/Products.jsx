import React, { useCallback, useEffect, useMemo, useState } from 'react'
import Carts from './Carts'

const Products = () => {

    const [saveData, setSaveData] = useState([])

    const [cartsData, setCartsData] = useState([])

    


    const fetchData = async () => {

        try {

            const res = await fetch("https://dummyjson.com/products?limit=20")

            const result = await res.json()

            const key = Object.keys(result).find((e) => Array.isArray(result[e]))

            setSaveData(result[key])

        } catch (error) {
            console.log(error);

        }

    }

    useEffect(() => {
        fetchData()
    }, [])


    const addtocart = useCallback((product) => {

        //const updatedValue = [...cartsData, product]

        setCartsData((p)=>[...p,product])

        



        

    },[])

    const total = useMemo(()=>{
        return cartsData.reduce((a,e)=>a + e.price,0)
    },[cartsData])


    return (
        <>

            <h1 className='text-3xl text-red-600 font-bold text-center m-10 mb-5'>Products</h1>

            <div className='flex justify-center gap-10 '>
                <h1 className='text-orange-400 bg-black py-1 px-1 font-extrabold text-center'>Cart Items : {cartsData.length}</h1>

                <h1 className='text-green-400 bg-black font-extrabold py-1 px-1 text-center'>Total Price: {total.toFixed(2)}</h1>
            </div>


            <div>

                {saveData.map((e) => (
                    <Carts
                        key={e.id}
                        data={e}
                        addtocart={addtocart}
                    />
                ))}

            </div>

            <div className='flex flex-col items-center'>

                <div>
                    <h1 className='text-orange-400 text-5xl  bg-black py-2 px-2 mb-4 font-extrabold text-center'>My Carts</h1>

                </div>

                <div className='text-center flex justify-center gap-10 shadow-sm shadow-gray-600 m-5 flex-wrap'>
                    {cartsData.map((e) => (

                        <div key={e.id} className='border-1 m-10 p-10 flex flex-col gap-2 w-50 flex-wrap'>

                            <h1><span className='font-bold'>Title :</span> {e.title}</h1>
                            <h1><span className='font-bold'>Price :</span> ${e.price}</h1>
                            <div className='flex justify-center items-center'>
                                <img src={e.thumbnail} alt={e} width="100" />
                            </div>
                            <button className='bg-rose-500 hover:border-black border-2 border-white py-1 px-1 font-semibold'>Buy Now</button>
                        </div>

                    ))}
                </div>

                <div>
                    <button>Buy All</button>
                </div>

            </div>


        </>
    )
}

export default Products





