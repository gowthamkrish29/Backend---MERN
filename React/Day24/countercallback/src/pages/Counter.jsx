import React, { useCallback, useEffect, useState } from 'react'
import Employee from '../reactmemo/Employee';

 const empData = [
    { id: 1, name: "Gowtham", age: 20, department: "IT" },
    { id: 2, name: "Rahul", age: 22, department: "HR" },
    { id: 3, name: "Arun", age: 21, department: "Finance" },
    { id: 4, name: "Karthik", age: 23, department: "Developer" },
    { id: 5, name: "Vijay", age: 24, department: "Testing" }
  ]

const Counter = () => {


  const [count, setCount] = useState(0)

  console.log("rendering");
  

  const [theme, setTheme] = useState(false)


  const handleTheme = () => {

    setTheme(!theme)

  }

  const handleIncrement = useCallback(() => {
    setCount(p => p + 1)
  }, [])

  const handleDecrement = useCallback(() => {
    setCount(p => p - 1)
  }, [])

  const handleReset = useCallback(() => {
    setCount(0)

  }, [])

  useEffect(() => {
    console.log("Increment : ", handleIncrement);

    console.log("Decrement : ", handleDecrement);

    console.log("Reset : ", handleReset);

  }, [handleIncrement, handleDecrement, handleReset])

  return (
    <>

      <div className={theme ? "bg-black text-white h-screen" : "bg-white text-black h-screen"}>
        <div className='flex justify-center gap-10 '>
          <h1 className='bg-red-500 p-1 rounded-md font-bold m-10'>Count: {count}</h1>

          <button onClick={handleTheme} className='bg-red-500 p-1 rounded-md font-bold m-10'>{theme ? "LIGHT" : "DARK"}</button>
        </div>

        <div className='m-10 flex flex-col items-center gap-5'>

          <button onClick={handleIncrement} className='border p-1 rounded-md'>INCREMENT</button>
          <button onClick={handleDecrement} className='border p-1 rounded-md'>DECREMENT</button>
          <button onClick={handleReset} className='border p-1 rounded-md'>RESET</button>

        </div>
      </div>

      <div>

        {console.log("Parent empData:", empData)}

        <Employee empData={empData}/>
      </div>

    </>
  )
}

export default Counter