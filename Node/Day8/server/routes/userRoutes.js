import express from 'express'
import userData, { getUserData } from '../controllers/userControllers.js'

// http://localhost:5000/api/datas/register

// http://localhost:5000/api/datas/get

export const userRoutes = express.Router()

userRoutes.post("/register" ,userData)

userRoutes.get("/get", getUserData)

export default userRoutes