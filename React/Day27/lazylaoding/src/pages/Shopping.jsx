
import React from 'react'

const Shopping = ({ data, mycart, carts = [] }) => {

  if (!data) {
    return <h1>Product data is missing</h1>
  }

  return (
    <>
      <div className='shadow-lg shadow-gray-800 p-5 rounded-md w-60'>

        <h1><b>Name:</b> {data.name}</h1>

        <h1><b>Cuisine:</b> {data.cuisine}</h1>

        <h1><b>Tags:</b> {data.tags?.join(", ")}</h1>

        <img
          src={data.image}
          alt={data.name}
          className='w-30 mx-auto p-3'
        />

        <button
          onClick={() => mycart(data)}
          className='bg-black text-white p-2 rounded-md'
        >
          Add to Cart
        </button>

      </div>

    
      <div>
        {carts.length > 0 ? (
          carts.map((e, i) => (
            <div key={i}>

              <h1>Name: {e.name}</h1>
              <h1>Cuisine: {e.cuisine}</h1>
              <h1>Tags: {e.tags?.join(", ")}</h1>

              <img
                src={e.image}
                alt={e.name}
                className="w-30 mx-auto"
              />
            </div>
          ))
        ) : (
           <h1>Your Shopping Cart is Empty</h1>
        )}
      </div>


    </>

  )
}

export default Shopping
