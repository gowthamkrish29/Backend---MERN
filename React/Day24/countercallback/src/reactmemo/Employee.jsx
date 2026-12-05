import React from 'react'

const Employee = ({ empData }) => {


  console.log("emplyoee rendering" , empData);


  return (
    <>

    <div>
      {empData.map((e)=>(
        <div key={e.id}>
          <h1><b>Name: </b>{e.name}</h1>
          <h1><b>Age: </b>{e.age}</h1>
          <h1><b>Deparment: </b>{e.deparment}</h1>
        </div>
      ))}
    </div>

    </>
  )
}

export default React.memo(Employee)