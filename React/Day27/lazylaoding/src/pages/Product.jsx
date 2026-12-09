
import React, { useEffect, useMemo, useState } from 'react'
import Shopping from './Shopping'

const Product = ({carts , setCarts}) => {

  const [saveData, setSaveData] = useState([])
  const [search, setSearch] = useState("")
  const [loading, setLoading] = useState(true)
  const [cat, setCat] = useState("")

  const fetchData = async () => {

    try {

      setLoading(true)

      const res = await fetch("https://dummyjson.com/recipes")

      const result = await res.json()

      const key = Object.keys(result).find((e) =>
        Array.isArray(result[e])
      )

      setSaveData(result[key])

    } catch (error) {

      console.log("Error:", error)

    } finally {

      setLoading(false)

    }

  }

  useEffect(() => {
    fetchData()
  }, [])

  const handleSearch = (e) => {
    setSearch(e.target.value)
  }

  const searchProcess = useMemo(() => {

    let copy = [...saveData]

    copy = copy.filter((e) =>
      e.name.toLowerCase().includes(search.toLowerCase())
    )

    if (cat) {

      copy = copy.filter((e) => e.cuisine == cat)

    }


    return copy

  }, [saveData, search, cat, ])

  const duplicateValue = [...new Set(saveData.map((e, i) => e.cuisine))]

  const handleCat = (e) => {

    setCat(e.target.value)

  }


  const mycart = (mydata) => {

    setCarts((p) => [...p, mydata])

  }



  return (
    <>

      <h1 className='text-center m-10 text-2xl font-bold'>
        Products
      </h1>

      <div className='flex justify-center gap-10 m-10'>

        <input
          type="text"
          placeholder='Search Products'
          onChange={handleSearch}
          value={search}
          className='border p-2 rounded-md'
        />

        <select onChange={handleCat} className='border p-2 rounded-md'>
          <option value="">Cuisine</option>
          {duplicateValue.map((e) => (
            <option key={e} value={e}>{e}</option>
          ))}

        </select>

      </div>



      {loading ? (

        <div className='flex justify-center gap-10 flex-wrap'>

          {[1, 2, 3, 4, 5, 6].map((e) => (

            <div
              key={e}
              className='shadow shadow-gray-700 p-3 w-50 rounded-md animate-pulse'
            >

              <div className='h-5 bg-gray-300 rounded mb-3'></div>

              <div className='h-4 bg-gray-300 rounded mb-3'></div>

              <div className='h-4 bg-gray-300 rounded mb-3'></div>

              <div className='h-32 bg-gray-300 rounded'></div>

            </div>

          ))}

        </div>

      ) : (


        searchProcess.length > 0 ? (

          <div className='flex justify-center gap-10 flex-wrap text-center'>

            {searchProcess.map((e) => (
              <Shopping key={e.id} data={e} mycart={mycart} carts={carts}/>
            ))}

          </div>

        ) : (

          <h1 className='text-center m-10 text-2xl font-bold text-red-500'>
            NO DATA FOUND...
          </h1>

        )

      )}

      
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


      



    </>)


}

export default Product



