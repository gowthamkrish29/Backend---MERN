import axios from 'axios'
import React, { useState } from 'react'

const App = () => {


  const [userData, setUserData] = useState({ name: "", age: "", email: "" })

  const [newData , setNewData] = useState([])

  const handleChange = (e) => {

    setUserData({ ...userData, [e.target.name]: e.target.value })

  }

  const handleSubmit = async(e) => {

    try {

      e.preventDefault()

      const res = await axios.post("http://localhost:5000/api/crud/add" , userData)

      console.log(res);
      
      setNewData({ ...newData} , res.data.data)

      setUserData({ name: "", age: "", email: "" })


    } catch (error) {
      
    }

  }

  return (
    <>

      <div className='text-3xl font-bold text-center m-5'>
        CRUD OPERATION
      </div>

      <form onSubmit={handleSubmit}>

        <input type="text" value={userData.name} name='name'
          placeholder="Enter Your Name" onChange={handleChange} required/>

        <input type="number" value={userData.age} name='age'
          placeholder="Enter Your Age" onChange={handleChange} required/>

        <input type="text" value={userData.email} name='email'
          placeholder="Enter Your Email" onChange={handleChange} required/>

        <button type='submit'>Save Data</button>

      </form>

    </>
  )
}

export default App