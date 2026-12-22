import express from 'express'
import addData, { login ,getData , upadateData , deleteData} from '../controlles/authControllers.js'

// http://localhost:5000/api/auth/register
// http://localhost:5000/api/auth/login
// http://localhost:5000/api/auth/getdata
// http://localhost:5000/api/auth/update/:
// http://localhost:5000/api/auth/update/:
// http://localhost:5000/api/auth/delete/:

export const routes = express.Router()

routes.post("/register" , addData)
routes.post("/login" , login)
routes.get("/getdata" , getData)
routes.put("/update/:userid" , upadateData)
routes.delete("/delete/:userid" , deleteData)

export default routes