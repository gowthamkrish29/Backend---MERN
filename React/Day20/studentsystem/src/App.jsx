import { useEffect, useRef, useState } from "react"


const App = () => {

  const nameRef = useRef(null)
  const emailRef = useRef(null)
  const ageRef = useRef(null)
  const courseRef = useRef(null)

  const [showData, setShowData] = useState([])

  const [edit, setEdit] = useState(null)


  const getDatas = () => {

    const datas = JSON.parse(localStorage.getItem("StudentDatas")) || []

    setShowData(datas)

  }

  useEffect(() => {
    getDatas()
  }, [])


  const handleSubmit = (e) => {

    e.preventDefault()

    const datas = {
      id: Date.now(), username: nameRef.current.value,
      useremail: emailRef.current.value,
      userage: ageRef.current.value,
      usercourse: courseRef.current.value
    }

    const newData = JSON.parse(localStorage.getItem("StudentDatas")) || []

    newData.push(datas)

    localStorage.setItem("StudentDatas", JSON.stringify(newData))

    getDatas();

    nameRef.current.value = "";
    emailRef.current.value = "";
    ageRef.current.value = "";
    courseRef.current.value = ""

  }

  const handleEdit = (element) => {

    nameRef.current.value = element.username
    emailRef.current.value = element.useremail
    ageRef.current.value = element.userage
    courseRef.current.value = element.usercourse

    setEdit(element.id)

  }


  const handleDelete = (id) => {

    const newData = JSON.parse(localStorage.getItem("StudentDatas")) || []

    const result = newData.filter((e) => e.id !== id);

    localStorage.setItem("StudentDatas", JSON.stringify(result))

    if (edit === id) {
      setEdit(null)

      nameRef.current.value = ""
      emailRef.current.value = ""
      ageRef.current.value = ""
      courseRef.current.value = ""
    }

    getDatas()
  }

  const handleCancel = ()=>{

    nameRef.current.value = ""
    emailRef.current.value = ""
    ageRef.current.value = ""
    courseRef.current.value = "";

    setEdit(null)

  }


  return (
    <>

      <div className="flex flex-col items-center m-10">

        <h1 className="font-bold text-2xl mb-5 tracking-widest text-rose-500">STUDENT DETAILS</h1>

        <form onSubmit={handleSubmit} className="flex gap-5">

          <input type="text" placeholder="Enter your Name"
            ref={nameRef}
            required
            className="w-50 border-2" />

          <input type="email" placeholder="Enter your Email"
            ref={emailRef}
            required
            className="w-50 border-2" />

          <input type="number" placeholder="Enter your Age"
            ref={ageRef}
            required
            className="w-50 border-2" />

          <input type="text" placeholder="Enter Course Name"
            ref={courseRef}
            required
            className="w-50 border-2" />


          {edit == null ? (<button className="bg-emerald-400 px-5 py-1 border-2 border-white
        hover:border-black font-semibold m-5 rounded-xl"
            type="submit">Add</button>) : (<>

              <button className="bg-green-400 px-5 py-1 border-2 border-white
        hover:border-black font-semibold m-5 rounded-xl"
                type="submit">Update</button>


              <button className="bg-gray-400 px-5 py-1 border-2 border-white
        hover:border-black font-semibold m-5 rounded-xl"
                type="button"
                onClick={handleCancel}>Cancel</button>

            </>)}
        </form>



      </div>

      <div className="flex justify-center flex-wrap gap-10 m-5">
        {showData.map((e) => (
          <div key={e.id} className="bg-black text-white p-5">
            <h1>Username: {e.username}</h1>
            <h1>UserEmail{e.useremail}</h1>
            <h1>UserAge: {e.userage}</h1>
            <h1>UserCourse: {e.usercourse}</h1>

            <div className="flex justify-center gap-5 mt-5">
              <button
                onClick={() => handleEdit(e)}
                className="bg-amber-500 px-4 font-semibold border-2
                text-black hover:border-white">EDIT</button>

              <button
                onClick={() => handleDelete(e.id)}
                className="bg-red-500 px-4 font-semibold border-2
               text-black hover:border-white">DELETE</button>
            </div>

          </div>
        ))}
      </div>





    </>
  )
}

export default App