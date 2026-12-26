import express from 'express'
import { addData , getdata , updateData , deleteData } from '../controllers/studentControllers.js'

// http://localhost:5000/api/student/register
// http://localhost:5000/api/student/getdata
// http://localhost:5000/api/student/update/:
// http://localhost:5000/api/student/delete/:


export const routes = express.Router()

routes.post("/register" , addData)
routes.get("/getdata" , getdata)
routes.put("/update/:userid" , updateData)
routes.delete("/delete/:userid" , deleteData)


export default routes