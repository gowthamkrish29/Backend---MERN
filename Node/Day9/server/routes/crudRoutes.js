import express from 'express'
import addingData, { gettingData  , getById , updateData , deleteData} from '../controllers/crudControllers.js'

// http://localhost:5000/api/crud/register
// http://localhost:5000/api/crud/getdatas
// http://localhost:5000/api/crud/getonedata/:
// http://localhost:5000/api/crud/update/:
// http://localhost:5000/api/crud/delete/:



export const routes = express.Router()

routes.post("/register" ,addingData)
routes.get("/getdatas" , gettingData)
routes.get("/getonedata/:userid" , getById)
routes.put("/update/:userid" , updateData)
routes.delete("/delete/:userid" , deleteData)


export default routes