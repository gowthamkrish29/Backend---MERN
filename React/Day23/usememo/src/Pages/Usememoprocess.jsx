import React, { useEffect, useState } from 'react'

const Usememoprocess = () => {

    const [saveData , setSaveData] = useState([])

    const fetchProcess = async ()=>{

        try{

            const res = await fetch("https://dummyjson.com/products?lomit=10")

            const result = await res.json()

            setSaveData(result.products)

        }

        catch(error){
            console.log("Error:" , error);
            
        }

    }

    useEffect(()=>{
        fetchProcess()
    }, [])

  return (
    <>

    <div className='flex flex-col items-center '>
        <h1 className='text-2xl m-5 font-bold'>Products</h1>

        <div className=' flex flex-wrap justify-center gap-20 m-5'>
            {saveData.map((e)=>(
                <div key={e.id} className='w-60 p-5 shadow-md shadow-black rounded-xl text-center hover:scale-105 transition duration-300'>
                    <h1><span className='font-bold'>Title:</span> {e.title}</h1>
                    <h1><span className='font-bold'>Category: </span>{e.category}</h1>
                    <h1><span className='font-bold'>Price: </span>{e.price}</h1>
                </div>
            ))}
        </div>
    </div>

    

    </>
  )
}

export default Usememoprocess