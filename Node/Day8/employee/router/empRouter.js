import express from 'express'
import empData, { getEmp } from '../controller/empController.js'

// http://localhost:5000/api/employee/data
// http://localhost:5000/api/employee/get

export const empRoutes = express.Router()

empRoutes.post("/data" , empData)
empRoutes.get("/get" , getEmp)

export default empRoutes