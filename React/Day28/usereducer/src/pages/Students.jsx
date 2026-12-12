import React, { useEffect, useState } from 'react'

const Students = () => {

  const [studentData, setStudentData] = useState({ stuname: "", stuemail: "", stuage: "", stucourse: "" })

  const [newdata, setNewData] = useState([])

  const [editData, setEditData] = useState("")

  const handleChange = (e) => {

    setStudentData((p) => ({ ...p, [e.target.name]: e.target.value }))

  }

  const handleSubmit = (e) => {

    e.preventDefault()

    setNewData((p) => [...p, studentData])

    setStudentData({ stuname: "", stuemail: "", stuage: "", stucourse: "" })

  }


  const handleEdit = (element , id) =>{

    setStudentData(element)

    setEditData(id)

  }

  const handleDelete = (did)=>{

    const updatedData = newdata.filter((e,i)=>i !==did)

    setNewData(updatedData)

    setStudentData({ stuname: "", stuemail: "", stuage: "", stucourse: "" })

  }

  const handleUpdate =(e)=>{

    e.preventDefault()

    const updatedData = newdata.map((e,i)=> i === editData ? studentData : e )

    setNewData(updatedData)

    setStudentData({ stuname: "", stuemail: "", stuage: "", stucourse: "" })

    setEditData(null)

  }

  const handleCancel = (e)=>{

    e.preventDefault()

    setStudentData({ stuname: "", stuemail: "", stuage: "", stucourse: "" })

    setEditData(null)
    
  }


  useEffect(()=>{
    
  })


  return (
    <>

      <div className='text-center text-indigo-800'>
        <h1 className='font-semibold tracking-wider pt-5 text-2xl'>Student Management Application</h1>
      </div>

      <form className='flex justify-center gap-3 flex-wrap mt-5 font-bold'
        onSubmit={handleSubmit}>

        <div className='flex flex-col items-center gap-3  p-5 shadow-md rounded-2xl shadow-gray-950'>
          <label className='font-bold'>Enter Your Name:</label>
          <input type="text" placeholder='Enter Your Name' required
            name="stuname"
            value={studentData.stuname}
            onChange={handleChange}
            className='border rounded-sm ' />

          <label className='font-bold'>Enter Your Email:</label>
          <input type="email" placeholder='Enter Your Email' required
            name="stuemail"
            value={studentData.stuemail}
            onChange={handleChange}
            className='border rounded-sm' />

          <label className='font-bold'>Enter Your Age:</label>
          <input type="number" placeholder='Enter Your Age' required
            name="stuage"
            value={studentData.stuage}
            onChange={handleChange}
            className='border rounded-sm ' />

          <label className='font-bold'>Enter Course Name:</label>
          <input type="text" placeholder='Enter Course Name' required
            name="stucourse"
            value={studentData.stucourse}
            onChange={handleChange}
            className='border rounded-sm ' />

        

          {editData === "" ? (
              <button type='submit' className='bg-green-950 rounded-md text-white px-3 py-1 font-semibold hover:text-amber-400'
          >Add</button>
          ) : (<>
          <button type='button' className='bg-green-950 rounded-md text-white px-3 py-1 font-semibold hover:text-amber-400'
          onClick={handleUpdate}>Update</button>
            
            <button type='button' className='bg-green-950 rounded-md text-white px-3 py-1 font-semibold hover:text-amber-400'
          onClick={handleCancel}>Cancel</button></>)}

        </div>
      </form>

      <table className='border-collapse border w-[90%]  mt-10 mx-10 text-center'>

        <thead>
          <tr className="bg-amber-400">
            <th className='border p-3'>ID</th>
            <th className='border p-3'>NAME</th>
            <th className='border p-3'>AGE</th>
            <th className='border p-3'>EMAIL</th>
            <th className='border p-3'>COURSE</th>
            <th className=' border p-3'>ACTION</th>
          </tr>
        </thead>

        <tbody className='font-bold'>
        {newdata.length > 0 ? (
          newdata.map((e, i) => (
            <tr key={i}>
              <td className='border'>{i + 1}</td>
              <td className='border p-3'>{e.stuname}</td>
              <td className='border p-3'>{e.stuage}</td>
              <td className='border p-3'>{e.stuemail}</td>
              <td className='border p-3'>{e.stucourse}</td>
              <td className='border p-3'>
               <button className='bg-blue-500 hover:text-black font-semibold text-white px-4 py-2 rounded'
               onClick={()=>{handleEdit(e,i)}}>Edit</button>



              <button className='bg-red-500 text-white hover:text-black font-semibold px-4 py-2 rounded ml-3'
              onClick={()=>{handleDelete(i)}}>Delete</button>
              </td>
            </tr>
          ))
        ) : (
          <>
           <h1 className='m-5 font-bold text-center text-red-500'>NO DATA FOUND!!!</h1></>
        )}
        </tbody>

      </table>

    </>
  )
}

export default Students

{/* <div className='flex justify-center m-10 gap-5 flex-wrap '>
        {newdata.map((e,i)=>(
          <div key={i} className='border p-4 w-70 text-center'>
              <h1 className='text-amber-800 font-bold'><b className='text-green-700'>Name: </b>{e.stuname}</h1>
              <h1 className='text-amber-800 font-bold'><b className='text-green-700'>Email: </b>{e.stuemail}</h1>
              <h1 className='text-amber-800 font-bold'><b className='text-green-700'>Age: </b>{e.stuage}</h1>
              <h1 className='text-amber-800 font-bold'><b className='text-green-700'>Course: </b>{e.stucourse}</h1>
          </div>
        ))}
      </div> */}