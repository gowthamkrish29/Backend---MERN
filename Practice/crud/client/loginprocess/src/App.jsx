import axios from 'axios'
import React, { useEffect, useState } from 'react'

const App = () => {

  const [userData, setUserData] = useState({ name: "", age: "", email: "" })

  const [newData, setNewData] = useState([])

  const [edit , setEdit] = useState(null)

  const handleChange = (e) => {

    setUserData({ ...userData, [e.target.name]: e.target.value })

  }


  const handleSubmit = async (e) => {

    try {

      e.preventDefault()

      const res = await axios.post("http://localhost:5000/api/crud/add", userData)

      alert("Data Added Successfully")

      setNewData([...newData , res.data.data])

      setUserData({ name: "", age: "", email: "" }) 

    } catch (error) {

      // alert("Error")

      alert(error.response.data.message)

    }

  }

  const handleEdit = (users)=>{

    setUserData({
      name : users.name,
      age : users.age,
      email : users.email
    })

    setEdit(users._id)

  }


  const handleCancel = ()=>{

    setUserData({name :"" , age:"" , email : ""})

    setEdit(null)

  }


  const handleUpadate = async(e)=>{

      e.preventDefault()

    try {


      const upadetData = await axios.put(`http://localhost:5000/api/crud/update/${edit}` , userData)
      
      alert(upadetData.data.message)

      setNewData(prev => prev.map((e)=>e._id === edit ? upadetData.data.data : e))

      setUserData({name :"" , age:"" , email:""})

      setEdit(null)
      
    } catch (error) {

      // alert(error.response.data.message)
      console.log(error);
      
      alert(error.response?.data?.message || "Update Failed")
      
    }

  }


  const handleDelete = async(userid)=>{

    try {

      const deleteProcess = await axios.delete(`http://localhost:5000/api/crud/delete/${userid}`)

      alert(deleteProcess.data.message)

      setNewData(newData.filter((e)=> e._id !== userid))

      
    } catch (error) {
      
      alert(error.response?.data?.message || "Delete Failed")

    }

  }



  return (
    <>

      <div>
        Crud Process
      </div>

      <form onSubmit={handleSubmit}>

        <input type="text" name="name" value={userData.name}
          placeholder='Enter Your Name'
          onChange={handleChange} required/>

        <input type="number" name="age" value={userData.age}
          placeholder='Enter Your Age'
          onChange={handleChange} required/>

        <input type="email" name="email" value={userData.email}
          placeholder='Enter Your Email'
          onChange={handleChange} required/>


          {edit === null ? <button type='submit'>Save</button> : 
          <>
          <button type='button' onClick={handleUpadate}>Update</button>
          <button type='button' onClick={handleCancel}>Cancel</button>
          </>}

        

      </form>

      <table border={5} cellPadding={4} cellSpacing={6} width={1000}>
        <thead>
          <tr>
            <th>S.No</th>
            <th>Name</th>
            <th>Age</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {newData.length==0 ? <tr>
            <td colSpan={5}>No Data Found</td>
          </tr> : newData.map((e,i)=>(
            <tr key={i}>
              <td>{i+1}</td>
              <td>{e.name}</td>
              <td>{e.age}</td>
              <td>{e.email}</td>
              <td>
                <button onClick={()=>handleEdit(e)}>Edit</button> <button onClick={()=>handleDelete(e._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>


    </>
  )
}

export default App