const { useState, useEffect } = require("react")

const data = (url)=>{

    const [showData , setShowData] = useState({})

    const fetchProcess = async ()=>{

        try{

            const res = await fetch(url)

            const result = await res.JSON 

            console.log(result);

            setShowData(result)
            

        }

        catch(error){

            console.log("Error : " , error);
            

        }

    }

    useEffect(()=>{
        fetchProcess()
    }, [])

    return(showData)


}

export default data