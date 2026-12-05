import { useEffect, useState } from "react"

const App = () => {

  const [saveData, setSaveData] = useState([])

  const fetchData = async () => {

    try {

      const res = await fetch("")

      const result = await res.json()

      const key = Object.keys(result).find((e) => Array.isArray(result[e]))

      setSaveData(key)

    } catch (error) {
      console.log("Error:", error);
    }

  }

  useEffect(()=>{
    fetchData()
  } , [])


  const 



  return (
    <>




    </>
  )
}

export default App