import express from 'express'
import { addData ,loginprocess } from '../controllers/loginControllers.js'

// http://localhost:5000/api/pages/register
// http://localhost:5000/api/pages/login

export const routes = express.Router()

routes.post("/register" , addData)
routes.post("/login" , loginprocess)

export default routes