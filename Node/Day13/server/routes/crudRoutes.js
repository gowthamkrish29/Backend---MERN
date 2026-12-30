import express from "express"
import addData, { dashboardProcess, loginData } from "../controllers/crudControllers.js"


// http://localhost:/api/app/register
// http://localhost:/api/app/login
// http://localhost:/api/app/dashboard


export const routes = express.Router()



routes.post("/register" , addData)
routes.post("/login" , loginData)
routes.get("/dashboard" , dashboardProcess)

export default routes