
const arr = []

export const addStudentData = (req, res) => {

    console.log("POST API CALLED!")
    console.log("Student Data:", req.body)

    const { name, city, course } = req.body

    if (!name || !city || !course) {
        return res.status(400).json({
            msg: "Please provide name, city and course"
        })
    }

    const obj = { id:Date.now() ,  name, city, course }

    arr.push(obj)

    console.log("Student Array:", arr)

    res.status(201).json({
        msg: "Successfully added into array",
        data: obj
    })
}

export const getStudentData = (req, res) => {

    if (arr.length === 0) {
        return res.status(404).json({
            msg: "No Data Found"
        })
    }

    res.status(200).json({ arr })
}


export const getStudentById = (req , res)=>{

    const {id} = req.params

    res.status(200).json({msg:"Student Id received" , studentId : id})

}

export const searchStudent = (req , res)=>{

    const {name  , city} = req.query

    res.status(200).json({msg:"Search Student" , name:name , city:city})

}

export const getStudentHeader = (req , res)=>{

    const username = req.header.username
    const course = req.header.course

    res.status(200).json({msg:"Header Received" , username : username , course : course })

}