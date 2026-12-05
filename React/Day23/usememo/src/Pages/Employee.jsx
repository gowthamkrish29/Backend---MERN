import React, { useMemo, useState } from 'react'


const emp = [

    { name: "Gowtham", age: 20, salary: 55000, department: "IT" },
    { name: "Krish", age: 20, salary: 65000, department: "CSE" },
    { name: "Author", age: 36, salary: 35000, department: "EEE" },
    { name: "Morgan", age: 22, salary: 15000, department: "MECH" },
    { name: "Victor", age: 27, salary: 20000, department: "ECE" },
    { name: "Mike", age: 31, salary: 18000, department: "CS" },
    { name: "Jack", age: 30, salary: 15000, department: "IT" },
    { name: "Miller", age: 33, salary: 100000, department: "ECE" },
    { name: "Xavi", age: 25, salary: 33000, department: "CSE" },
    { name: "Henry", age: 35, salary: 29000, department: "EEE" }

  ]

const Employee = () => {

  const [search, setSearch] = useState("")

  const [cat, setCat] = useState("")

  const [sort  , setSort] = useState("")

  const [theme , setTheme] = useState(false)



  const handleSearch = (e) => {

    setSearch(e.target.value)

  }


  const handleCategory = (e) => {

    setCat(e.target.value)

  }
  

  const handleSort = (e)=>{

    setSort(e.target.value)

  }


   const filteredEmployees = useMemo(()=>{

     let copy = [...emp]

    if (search) {

    copy = copy.filter((e, i) => e.name.toLowerCase().includes(search.toLowerCase()))

  }



  if (cat) {

    copy = copy.filter((e, i) => e.department == cat)

  }

  if(sort === "low"){

    copy = copy.sort((a,b)=>a.salary - b.salary)

  }

  if(sort === "high"){

    copy = copy.sort((b,a)=> a.salary - b.salary)

  }

  return copy

   
  },[emp , search , cat , sort  ])

   const duplicateValue = [...new Set(emp.map((e,i)=>e.department))]  

    const totalSalary = useMemo(()=>{

    return filteredEmployees.reduce((a,c)=>a + c.salary ,0)

  })

  const handleTheme =(e)=>{

    e.preventDefault()
    setTheme(!theme)
  }

  
  return (
    <>

      <div className={theme ? 
         "bg-black text-white " : "bg-white text-black "
      }>

        <h1 className='text-center font-extrabold font-serif tracking-widest text-2xl m-10'>Employess</h1>

      <form className='text-center mt-5 flex gap-6 justify-center'>

        <input type="text" placeholder='Search Employee'
          onChange={handleSearch}
          value={search}
          className='border p-2 rounded-lg' />

        <select onChange={handleCategory}
          className='border p-2 rounded-lg'>

          <option value="">Select One</option>
          {duplicateValue.map((e, i) => (
            <option value={e}>{e}</option>
          ))}

        </select>

        <select onChange={handleSort} 
        className='border p-2 rounded-lg'>
          <option value="">Select One</option>
          <option value="high">High to Low</option>
          <option value="low">Low to High</option>
        </select>

         <h1 className='border p-2 rounded-lg'>Total Salary :{totalSalary}</h1>

         <button onClick={handleTheme}
         className='border p-2 rounded-lg'
         >{theme ? "Light Mode" : "Dark Mode"}</button>

      </form>

      <div className='m-10 flex justify-center gap-5 flex-wrap '>
        
          {filteredEmployees.length > 0 ? (
            filteredEmployees.map((e, i) => (
          <div key={i} className='w-60 shadow-sm  shadow-gray-500 text-center p-3 rounded-2xl'>
            <h1><span className='font-bold'>Name :</span> {e.name}</h1>
            <h1><span className='font-bold'>Age :</span> {e.age}</h1>
            <h1><span className='font-bold'>Salary :</span> {e.salary}</h1>
            <h1><span className='font-bold'>Department :</span> {e.department}</h1>
          </div>
        ))
          ):(
            <h1 className='font-mono text-center text-3xl
             text-red-500 font-bold tracking-widest'>No Data Found!!</h1>
          )}

      </div>

      </div>




    </>
  )
}

export default Employee