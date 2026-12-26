import express from "express"
import {addData , deleteData, getData, updateData} from "../controllers/crudControllers.js"


// http://localhost:5000/api/datas/add
// http://localhost:5000/api/datas/get
// http://localhost:5000/api/datas/update
// http://localhost:5000/api/datas/delete



export const crudRoutes = express.Router()

crudRoutes.post("/add" , addData)
crudRoutes.get("/get" , getData)
crudRoutes.put("/update/:userid" , updateData)
crudRoutes.delete("/delete/:userid" , deleteData)


export default crudRoutes