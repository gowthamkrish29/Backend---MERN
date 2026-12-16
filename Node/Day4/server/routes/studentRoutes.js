import express from "express"
import { addStudentData, getStudentById, getStudentData, getStudentHeader, searchStudent } 
from "../controllers/studentControllers.js"

// http://localhost:6000/api/data/add
// http://localhost:6000/api/data/getData
// http://localhost:6000/api/data/student/:id
// http://localhost:5000/api/data/search?name=Victor&city=Bnaglore
// http://localhost:6000/api/data/header

const studentRoutes = express.Router()

studentRoutes.post("/add" , addStudentData)
studentRoutes.get("/getData" , getStudentData)
studentRoutes.get("/student/:id" , getStudentById)
studentRoutes.get("/search" , searchStudent)
studentRoutes.get("/header" , getStudentHeader)

export default studentRoutes