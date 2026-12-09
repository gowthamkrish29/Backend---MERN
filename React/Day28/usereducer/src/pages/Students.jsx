import React, { useState } from 'react'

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



  return (
    <>

      <div className='bg-amber-400 h-20 text-center'>
        <h1 className='font-extrabold tracking-wider pt-5 text-2xl'>Student Management Application</h1>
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

          <button type='submit' className='bg-green-950 rounded-md text-white px-3 py-1 font-semibold hover:text-amber-400'>Add</button>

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
            <th className=' p-3'>ACTION</th>
          </tr>
        </thead>

        <tbody>
          {newdata.map((e, i) => (
            <tr key={i}>
              <td>{i + 1}</td>
              <td className='border p-3'>{e.stuname}</td>
              <td className='border p-3'>{e.stuage}</td>
              <td className='border p-3'>{e.stuemail}</td>
              <td className='border p-3'>{e.stucourse}</td>
              <td className='border p-3'>
               <button className='bg-blue-500 hover:text-black font-semibold text-white px-4 py-2 rounded'>Edit</button>
              <button className='bg-red-500 text-white hover:text-black font-semibold px-4 py-2 rounded ml-3'>Delete</button>
              </td>
            </tr>
          ))}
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