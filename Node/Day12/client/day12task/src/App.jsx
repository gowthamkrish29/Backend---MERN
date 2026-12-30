import React, { useState } from 'react'
import axios from 'axios'

const App = () => {


  const [userDetails, setUserDetails] = useState({ username: "", useremail: "", userage: "" })

  const [userData, setUserData] = useState([])

  const [edit, setEdit] = useState(null)

  const handleChange = (e) => {

    setUserDetails({ ...userDetails, [e.target.name]: e.target.value })

  }

  const handleClick = async (e) => {

    try {

      e.preventDefault()

      const res = await axios.post("http://localhost:5000/api/datas/add", userDetails)

      alert(res.data.message)

      setUserData([...userData, res.data.data])

      setUserDetails({ username: "", useremail: "", userage: "" })


    } catch (error) {

      alert(error.response.data.message)

    }


  }

  const handleEdit = (users) => {

    setUserDetails({
      username: users.username,
      useremail: users.useremail,
      userage: users.userage
    })

    setEdit(users._id)

  }

  const handleDelete = async (userid) => {

    try {

      const deleteProcess = await axios.delete(`http://localhost:5000/api/datas/delete/${userid}`)

      alert(deleteProcess.data.message)

      setUserData(userData.filter((e) => e._id !== userid))

    } catch (error) {

      alert(error.response?.data?.message || "Delete Failed")

    }

  }

  const handleUpdate = async (e) => {

  e.preventDefault()

  try {

    const updateData = await axios.put(`http://localhost:5000/api/datas/update/${edit}`,userDetails)

    alert(updateData.data.message)

    setUserData(
      userData.map((e) =>
        e._id === edit ? updateData.data.data : e
      )
    )

    setUserDetails({ username: "", useremail: "", userage: "" })

    setEdit(null)

  } catch (error) {

    alert(error.response?.data?.message || "Update Failed")

  }

}

  const handleCancel = () => {

    setUserDetails({ username: "", useremail: "", userage: "" });

    setEdit(null)


  }

  return (
    <>

      <h1 className='text-2xl text-center text-red-500 '>CRUD Process</h1>

      <form onSubmit={handleClick}>

        <input type="text" value={userDetails.username} name='username' placeholder='Enter Your Name'
          onChange={handleChange} required />

        <input type="email" value={userDetails.useremail} name='useremail' placeholder='Enter Your Email'
          onChange={handleChange} required />

        <input type="number" value={userDetails.userage} name='userage' placeholder='Enter Your Age'
          onChange={handleChange} required />


        {edit === null ? <button type="submit">Save Data</button> : <>

          <button type="button" onClick={handleUpdate}>Update</button> <button type="button" onClick={handleCancel}>Cancel</button>
        </>}

        {/* <button type="submit">Save Data</button> */}

      </form>

      <table border={2} cellPadding={5} cellSpacing={5} width={1000}>
        <thead>
          <tr>
            <th>S.No</th>
            <th>User Name</th>
            <th>User Email</th>
            <th>User Age</th>
            <th>Action</th>
          </tr>
        </thead>
        {userData.length == 0 ? <tr>
          <td colSpan={6}>No Datas Found</td>
        </tr> : userData.map((e, i) => (
          <tr key={i}>
            <td>{i + 1}</td>
            <td>{e.username}</td>
            <td>{e.useremail}</td>
            <td>{e.userage}</td>
            <td><button onClick={() => handleEdit(e)}>Edit</button> <button onClick={() => handleDelete(e._id)}>Delete</button></td>
          </tr>
        ))}
      </table>


    </>
  )
}

export default App