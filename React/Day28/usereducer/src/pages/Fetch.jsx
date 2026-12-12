import React, { useEffect, useMemo, useState } from 'react'

const Fetch = () => {

  const [data, setData] = useState([])

  const [searchData , setSearcData] = useState("")

  const [isLoading , setIsLoading] = useState(true)

  const fetchData = async () => {

    try {

      // setIsLoading(true)

      const res = await fetch("https://jsonplaceholder.typicode.com/users")

      const result = await res.json()

      // const key = Object.keys(result).find((e) => Array.isArray(result[e]))

      setData(result)

    }catch (error) {

      console.log("Error: ", error);

    }finally{

      setIsLoading(false)

    }

  }

  const handleSearch = (e)=>{
    setSearcData(e.target.value)
  }

  const filteredData = useMemo(()=>{

    let copy = [...data]

    if(searchData){

      copy = copy.filter((e)=>e.name.toLowerCase().includes(searchData.toLowerCase()))

    }

    return copy

  },[data , searchData])

  useEffect(() => {
    fetchData()
  }, [])


  return (
    <>

      {isLoading  ?  (
        <h1 className='text-center text-red-500 m-10 font-bold'>Loading...</h1>
      ) : (<>
        <h1 className='text-3xl text-center mt-5 font-bold'>USER DETAILS</h1>

      <div className='flex justify-center m-10 '>
        <input type="text" placeholder='Search By Name...'
        className='border p-1 rounded-lg font-bold'
        value={searchData}
        onChange={handleSearch}/>
      </div>

      {data.length > 0 ? (
        <div className='flex justify-center gap-10 flex-wrap mt-10'>
        {filteredData.map((e)=>(
          <div key={e.id} className='w-80 mx-10 shadow-sm shadow-gray-800 rounded-2xl p-2 text-center pt-7'>
            <h1><b>Name: </b>{e.name}</h1>
            <h1><b>Email: </b>{e.email}</h1>
            <h1><b>City: </b>{e.address.city}</h1>
            <h1><b>Company name: </b>{e.company.name}</h1>
            <br />
          </div>
        ))}
      </div>
      ) : (
        <h1 className='text-red-500 font-bold text-center text-2xl'>NO DATA FOUND!!!</h1>
      )}

      </>)}
      
    </>
  )
}

export default Fetch