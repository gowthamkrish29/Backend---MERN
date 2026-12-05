import React, { useEffect, useMemo, useState } from 'react'

const User = () => {

  const [user , setUser] = useState([])

  const [search , setSearch] = useState("")

  const [cat , setCat] = useState("")

  const [ageFilter , setAgeFilter] = useState("")

  const fetctApi = async () => {

    try{

      const res = await fetch ("https://dummyjson.com/users?limit=24")

      const result = await res.json()

      const key = Object.keys(result).find((e)=>Array.isArray(result[e]))

      setUser(result[key])

    } catch(error){
      console.log("error:" , error);
      
    }
      
    }

    useEffect(()=>{
      fetctApi()
    },[])


    const handleSearch = (e)=>{
      setSearch(e.target.value)
    }

    const handleGender = (e)=>{
      setCat(e.target.value)
    }

    const handleSort =(e)=>{
      setAgeFilter(e.target.value)
    }

    const userData = useMemo(()=>{

      let copy = [...user]

      if(search){
        copy = copy.filter((e)=>e.firstName.toLowerCase().includes(search.toLowerCase()))
      }

      if(cat){

        copy = copy.filter((e)=>e.gender === cat)

      }

      if(ageFilter === "low"){
        copy = copy.sort((a,b)=>a.age - b.age)
      }

      if(ageFilter === "high"){
        copy = copy.sort((b,a)=>a.age - b.age)
      }

      return copy

    }, [user , search , cat , ageFilter])


    const userGender = [...new Set(user.map((e)=>e.gender))]

    const maleCount = user.filter((e)=>e.gender === "male").length

     const femaleCount = user.filter((e)=>e.gender === "female").length


  return (
    <>

      <h1 className='text-center text-3xl font-extrabold m-5 tracking-widest'>USER DETAILS</h1>

      <div className='flex justify-center gap-5'>

        <input type="text" placeholder='Search by first name'
        className='border p-1 rounded-sm '
        onChange={handleSearch} 
        value={search}/>

        <select onChange={handleGender} 
        className='border p-1 rounded-sm'
        value={cat}>
          <option value="">Select By Gender</option>
              {userGender.map((e)=>(
                <option key={e} value={e}>{e}</option>
              ))}
        </select>

        <select onChange={handleSort}
        className='border p-1 rounded-sm'>
          <option value="">Sort by age</option>
          <option value="high">High to Low</option>
          <option value="low">Low to High</option>
        </select>

        <p className='border p-1 rounded-sm'>Male Count : {maleCount}</p>

        <p className='border p-1 rounded-sm'>Female Count : {femaleCount}</p>

      </div>


    <div className='flex justify-center flex-wrap gap-10 m-10 '>

      {userData.length > 0 ? (
        userData.map((e)=>(
        <div key={e.id} className='w-40 h-auto border p-2 text-center shadow-xl'>
          <h1><span className='font-bold'>First Name:</span>{e.firstName}</h1>
          <h1><span className='font-bold'>Last Name: </span>{e.lastName}</h1>
          <h1><span className='font-bold'>Age: </span>{e.age}</h1>
          <h1><span className='font-bold'>Gender: </span>{e.gender}</h1>
        </div>
      ))
      ):(
        <h1 className='text-center font-bold text-3xl text-red-500 tracking-widest'>NO DATA FOUND!!!</h1>
      )}

    </div>


    </>
  )
}

export default User