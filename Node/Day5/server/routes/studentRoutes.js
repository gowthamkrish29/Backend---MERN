import express from "express"

    // http://localhost:6000/api/student/add

const studentRoutes = express.Router()

const students = [
    {
    id:1,
    name : "Gowtham",
    course : "MERN"},

    {
    id:2,
    name : "Author",
    course : "Java"},

    {
    id:3,
    name : "Victor",
    course : "Python"},
]

studentRoutes.get("/students" ,(req , res)=>{
    res.json(students)
})

studentRoutes.get("/students/:id" , (req , res)=>{

    const studentId = Number(req.params.id);

    const student = students.find((e)=> e.id === studentId)

    if(!student){
        return res.status(404).json({Message:"Student Not Found"})
    }

    res.json(student)

})

studentRoutes.post("/students" , (req , res)=>{

    const {name , age , course} = req.body

    const newStudent = {id:students.length + 1 , name , age ,course};

    students.push(newStudent)

    res.status(200).json({Message:"Student added successfully" , student: newStudent})
    
})



export default studentRoutes