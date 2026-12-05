import React, { useEffect, useRef, useState } from 'react'
import Timer from './components/Timer'

const App = () => {

  const nameRef = useRef(null)
  const emailRef = useRef(null)
  const ageRef = useRef(null)

  const [showData, setShowData] = useState([]);

  const [edit, setEdit] = useState(null)

  const getDatas = () => {

    const datas = JSON.parse(localStorage.getItem("useRefData")) || []

    setShowData(datas)

  }

  useEffect(() => {
    getDatas()
  }, [])

  const handleSubmit = (w) => {

    w.preventDefault();

    if (!nameRef.current.value || !emailRef.current.value || !ageRef.current.value) {
      alert("Please fill the form")
      return
    }

    const datas = {
      id: Date.now(), username: nameRef.current.value,
      useremail: emailRef.current.value,
      userage: ageRef.current.value
    }


    const oldDatas = JSON.parse(localStorage.getItem("useRefData")) || []

    oldDatas.push(datas)

    localStorage.setItem("useRefData", JSON.stringify(oldDatas))

    getDatas();

    nameRef.current.value = "";
    emailRef.current.value = "";
    ageRef.current.value = "";

    nameRef.current.focus()


  }

  const handleDelete = (id) => {

    const oldDatas = JSON.parse(localStorage.getItem("useRefData")) || []

    const result = oldDatas.filter((e) => e.id !== id);

    localStorage.setItem("useRefData", JSON.stringify(result))

    getDatas()

  }

  const handleEdit = (element)=>{

    nameRef.current.value = element.username
    emailRef.current.value = element.useremail
    ageRef.current.value = element.userage

    setEdit(element.id)

  }

  
  const handleCancel = ()=>{

    nameRef.current.value = "";
    emailRef.current.value = "";
    ageRef.current.value = "";

    setEdit(null)

  }

  return (
    <>
a
      <div className='flex flex-col items-center m-10'>
        <div>
          <h1 className='text-2xl font-bold mb-10'>STUDENT  DETAILS</h1>
        </div>

        <form className='flex gap-10' onSubmit={handleSubmit}>

          <input type="text" placeholder='Enter Name'
            ref={nameRef}
            required
            className='border-2 w-50 font-semibold' />

          <input type="email" placeholder='Enter Email'
            ref={emailRef}
            required
            className='border-2 w-50 font-semibold' />

          <input type="number" placeholder='Enter Age'
            ref={ageRef}
            required
            className='border-2 w-50 font-semibold' />

            {edit === null ? (<button type="submit"
            className='bg-teal-400 lg hover:cursor-pointer 
          px-3 py-1 font-semibold rounded-xl '>Add Data</button>):(<>
          <button type="submit"
            className='bg-teal-400 lg hover:cursor-pointer 
          px-3 py-1 font-semibold rounded-xl '>Update Data</button>
          
          <button onClick={handleCancel} type="button"
            className='bg-teal-400 lg hover:cursor-pointer 
          px-3 py-1 font-semibold rounded-xl '>Cancel Data</button></>)}

          

        </form>


      </div>


      <div className='flex flex-col gap-10 items-center'>
        <h2 className='text-2xl font-bold'>Total number of students : {showData.length}</h2>

        <div className='font-bold flex flex-wrap gap-15 justify-center items-center '>
          {showData.map((e) => (

            <div key={e.id} >

              <div className='text-center bg-white shadow-sm shadow-black flex items-center p-5 flex-col rounded-lg'>
                <p>User name : {e.username}</p>
                <p>User Email : {e.useremail}</p>
                <p>User Age :{e.userage}</p>

                <div className='flex gap-5 justify-center mt-1'>

                  <button
                    onClick={() => handleEdit(e , i)}
                    className='bg-black hover:bg-gray-900 text-white text-sm  hover:cursor-pointer 
                     font-semibold px-2 '>Edit</button>

                  <button
                    onClick={() => handleDelete(e.id)}
                    className='bg-black hover:bg-gray-900 text-white text-sm  hover:cursor-pointer 
                     font-semibold px-2 '>Delete</button>
                </div>

              </div>



            </div>

          ))}
        </div>

      </div>


      <Timer />

    </>

  )
}

export default App