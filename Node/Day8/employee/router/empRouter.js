import express from 'express'
import empData from '../controller/empController.js'

// http://localhost:5000/api/employee/data

export const empRoutes = express.Router()

empRoutes.post("/data" , empData)

export default empRoutes