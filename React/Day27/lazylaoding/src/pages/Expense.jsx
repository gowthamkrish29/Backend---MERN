import React, { useMemo, useState } from 'react'

const Expense = () => {

  const [showData , setShowData] = useState({expname:"" , expamount:"" , expdate:""})

  const [expenseList, setExpenseList] = useState([])

  const [selectMonth , setSelectMonth] = useState("")

  const handleExpense = (e)=>{

    setShowData((p)=>({...p,[e.target.name] : e.target.value})) 

  }

  const handleSubmit =(e)=>{
    e.preventDefault()

    // if(!showData.expname || !showData.expamount || !showData.expdate) {
    //   alert("Please fill the Data")
    //   return
    // }

    setExpenseList((p)=>[...p,{...showData, id:Date.now()}])

    setShowData ({expname:"" , expamount:"" , expdate:""})
  }

  const process = useMemo(()=>{

    let copy = [...expenseList] 

    if(selectMonth){
      copy = copy.filter((e)=>e.expdate.startsWith(selectMonth))
    }

    const count = copy.length

    const total = copy.reduce((a,c)=>a+Number(c.expamount),0)

    return {copy , count , total}

  } ,[expenseList, selectMonth])

  const handleDelete = (id)=>{

    setExpenseList((p)=>p.filter((e)=>e.id !== id))

  }
  

  return (
    <>

    <h1 className='text-center font-bold m-10 text-xl border-b-2 mx-auto w-50'>Expense Tracker</h1>

    <form className='flex justify-center gap-10' onSubmit={handleSubmit}>

      <input type="text" placeholder='Enter your Expense' className='border p-1 rounded-sm' required
      value={showData.expname} name='expname' onChange={handleExpense}/>

      <input type="number" placeholder='Enter the Amount' className='border p-1 rounded-sm' required
      value={showData.expamount} name='expamount' onChange={handleExpense}/>

      <input type="date" placeholder='Enter the Date' className='border p-1 rounded-sm' required
      value={showData.expdate} name='expdate' onChange={handleExpense}/>

      <button type="submit" className="bg-amber-400 p-1 border border-black rounded-md font-bold">Add</button>

    </form>

    <div className='flex justify-center gap-10 m-10 text-center'>
      <label className='font-bold'>Search By Month: </label>
      <input   value={selectMonth} type="month" 
      onChange={(e)=>setSelectMonth(e.target.value)}
      className='border p-2'/>

      <button onClick={()=>setSelectMonth("")} type='button'
        className='bg-black text-white px-4'>Clear</button>
    </div>
    
    {process.copy.length > 0 ? (
      <div className="flex justify-center gap-10 m-10 flex-wrap text-center">
      {process.copy.map((e)=>(
        <div key={e.id} className="border p-5 text-xl w-60">
          <h1><span className="font-bold">Expense:</span> {e.expname}</h1>
          <h1><span className="font-bold">Amount:</span> {e.expamount}</h1>
          <h1><span className="font-bold">Date:</span> {e.expdate}</h1>

          <div className='flex gap-10 justify-center mt-3'>
          {/* <button className='bg-black text-white px-5 py-0.5'>Edit</button> */}
          <button className='bg-black text-white px-5 py-0.5' onClick={()=>handleDelete(e.id)}>Delete</button>
        </div>
        </div>

      ))}
    </div>
    ):(
      <h1>NO DATA FOUND</h1>
    )}

    <div className='flex justify-center gap-10 font-bold'>
      <h1 className='bg-amber-400 text-black p-3'>Number of Expenses: <span className='text-red-500'>{process.count}</span></h1>

      <h1 className='bg-amber-400 text-black p-3'>Total Amount: <span className='text-red-500'>₹{process.total}</span></h1>
    </div>

    </>
  )
}

export default Expense