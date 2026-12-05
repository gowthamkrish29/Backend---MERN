import React from 'react'

const Carts = ({ data, addtocart }) => {

    return (
        <>
            <div className=' flex justify-center '>

                <div className='shadow-sm shadow-gray-600 gap-2 m-5 p-2 text-center w-50'>
                    <h1><span className='font-bold'>Title :</span> {data.title}</h1>
                    <h1><span className='font-bold'>Price :</span> ${data.price}</h1>
                    
                    <div className='flex justify-center items-center'>
                        <img src={data.thumbnail} alt={data.title} width="100" />
                    </div>

                    <button onClick={() => addtocart(data)}
                    className='border-2 border-white py-1 px-1 bg-amber-200 hover:border-black'>Add to Cart</button>

                </div>

                
            </div>

            

        </>
    )
}

export default Carts