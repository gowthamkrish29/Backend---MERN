import React, { useEffect, useMemo, useState } from 'react'

const Product = () => {

  const [data, setData] = useState([])

  const [search, setSearch] = useState("")

  const [cat, setCat] = useState("")

  const [sort, setSort] = useState("")

  const [theme, setTheme] = useState(false)

  const fetchProcess = async () => {

    try {

      const res = await fetch("https://dummyjson.com/products?limit=20")

      const result = await res.json()

      const key = Object.keys(result).find((e) => Array.isArray(result[e]))

      setData(result[key])

    }

    catch (error) {

      console.log(error);


    }

  }

  useEffect(() => {
    console.log("running");

    fetchProcess()
  }, [])

  const handleSearch = (e) => {
    setSearch(e.target.value)
  }

  const handleFilter = (e) => {
    setCat(e.target.value)
  }

  const handleSort = (e) => {
    setSort(e.target.value)

  }

  const handletheme = () => {

    setTheme(!theme)

  }


  const newData = useMemo(() => {

    let copy = [...data]

    if (search) {

      copy = copy.filter((e, i) => e.title.toLowerCase().includes(search.toLowerCase()))

    }

    if (cat) {
      copy = copy.filter((e, i) => e.category === cat)
    }

    if (sort === "low") {
      copy = copy.sort((a, b) => a.price - b.price)
    }

    if (sort === "high") {
      copy = copy.sort((b, a) => a.price - b.price)
    }



    return copy



  }, [data, search, cat, sort])

  const duplicateValue = [...new Set(data.map((e) => e.category))]

  const totalPrice = newData.reduce((acc, curr) => acc + curr.price, 0)


  return (
    <>

      <div className={theme ? "bg-gray-700 text-white " : "bg-white text-black "}>

        <div className='flex flex-col items-center'>
          <div className='text-3xl m-5 font-bold'>
            <h1>Products</h1>
          </div>

          <div className='flex gap-10'>

            <input type="text" placeholder='Search Products'
              className='border rounded-lg p-2'
              onChange={handleSearch}
              value={search} />

            <select onChange={handleFilter} className='border rounded-lg p-2'>

              <option value=''>Filter by category</option>
              {duplicateValue.map((e) =>
                <option value={e} key={e}>{e}</option>
              )}

            </select>

            <select onChange={handleSort} className='border rounded-lg p-2'>

              <option value="">Sort by price</option>
              <option value="high">High to Low</option>
              <option value="low">Low to High</option>

            </select>

            <h1 className='border rounded-lg p-2'>Total amount: ₹{totalPrice.toFixed(2)}</h1>

            <h1 onClick={handletheme} 
            className='border rounded-lg p-2'>{theme ? "Light" : "Dark"}</h1>

          </div>

          <div className='flex justify-center m-10 gap-10 flex-wrap'>
            {newData.length > 0 ? (
              newData.map((e) => (
                <div key={e.id} className='text-center w-50  border p-5'>

                  <div className='w-30 flex justify-center max-auto'>
                    <img src={e.thumbnail} alt={e.title} className='object-contain'/>
                  </div>
                  <h1><span className='font-bold'>Title: </span>{e.title}</h1>
                  <h1><span className='font-bold'>Category: </span>{e.category}</h1>
                  <h1><span className='font-bold'>Price: </span>{e.price}</h1>

                  <button className='bg-red-500 py-1 px-1 font-bold rounded-sm hover:border-black hover:border'>Add to cart</button>
                </div>
              ))
            ) : (
              <h1 className='text-center font-bold text-3xl text-red-500 tracking-widest'>NO DATA FOUND!!!</h1>
            )}
          </div>


        </div>

      </div>

    </>
  )
}

export default Product 